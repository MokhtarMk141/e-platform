'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ChatbotProductCard, ChatbotService } from '@/services/chatbot.service'
import './ChatBot.css'

const MAX_PROMPT_LENGTH = 4000
const MAX_COMPARE_PRODUCTS = 10
const USER_AVATAR = 'You'
const SESSION_STORAGE_KEY = 'oggy-chat-session-id'
const MESSAGES_STORAGE_KEY = 'oggy-chat-messages'
const OPEN_STORAGE_KEY = 'oggy-chat-open'
const DEFAULT_WIDTH = 380
const DEFAULT_HEIGHT = 520

interface Message {
  id: string
  role: 'user' | 'bot'
  content: string
  timestamp: Date
  products?: ChatbotProductCard[]
  filterSummary?: string[]
  matchType?: 'exact' | 'alternative' | 'none'
  usedFallback?: boolean
  isComparison?: boolean
}

interface StoredMessage extends Omit<Message, 'timestamp'> {
  timestamp: string
}

const suggestions = [
  'Best gaming PC',
  'Budget GPU picks',
  'Track my order',
  'Build help',
]

/* ── SVG Icons ─────────────────────────────────────────────────────────── */
function BotIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="8" width="18" height="12" rx="3" />
      <path d="M9 12h.01M15 12h.01" />
      <path d="M9 16h6" />
      <path d="M12 8V5" />
      <circle cx="12" cy="4" r="1.5" />
    </svg>
  )
}

function ResizeIcon() {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M1 5L5 1M1 9L9 1" />
    </svg>
  )
}

function getErrorMessage(error: unknown, fallback: string): string {
  if (error && typeof error === 'object') {
    const candidate = error as {
      message?: unknown
      error?: unknown
      data?: { message?: unknown }
    }

    if (typeof candidate.message === 'string' && candidate.message.trim()) {
      return candidate.message
    }

    if (typeof candidate.error === 'string' && candidate.error.trim()) {
      return candidate.error
    }

    if (typeof candidate.data?.message === 'string' && candidate.data.message.trim()) {
      return candidate.data.message
    }
  }

  return fallback
}

function createSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function getStoredSessionId(): string {
  if (typeof window === 'undefined') {
    return createSessionId()
  }

  const existing = window.localStorage.getItem(SESSION_STORAGE_KEY)
  if (existing) {
    return existing
  }

  const nextSessionId = createSessionId()
  window.localStorage.setItem(SESSION_STORAGE_KEY, nextSessionId)
  return nextSessionId
}

function loadStoredMessages(): Message[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const raw = window.localStorage.getItem(MESSAGES_STORAGE_KEY)
    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw) as StoredMessage[]
    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed
      .filter((item) => item && typeof item.content === 'string' && (item.role === 'user' || item.role === 'bot'))
      .map((item) => ({
        ...item,
        timestamp: new Date(item.timestamp),
      }))
  } catch {
    return []
  }
}

function storeMessages(messages: Message[]): void {
  if (typeof window === 'undefined') {
    return
  }

  const payload: StoredMessage[] = messages.map((message) => ({
    ...message,
    timestamp: message.timestamp.toISOString(),
  }))

  window.localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(payload))
}

function loadStoredOpenState(): boolean {
  if (typeof window === 'undefined') {
    return false
  }

  return window.localStorage.getItem(OPEN_STORAGE_KEY) === 'true'
}

export default function ChatBotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [error, setError] = useState('')
  const [models, setModels] = useState<string[]>([])
  const [currentModel, setCurrentModel] = useState('')
  const [modelStatus, setModelStatus] = useState<'connected' | 'disconnected' | 'loading'>('loading')
  const [sessionId, setSessionId] = useState('')

  // Compare mode state
  const [compareList, setCompareList] = useState<ChatbotProductCard[]>([])
  const [compareTooltipId, setCompareTooltipId] = useState<string | null>(null)

  // Resize state
  const [chatSize, setChatSize] = useState({ width: DEFAULT_WIDTH, height: DEFAULT_HEIGHT })
  const isResizingRef = useRef(false)
  const resizeStartRef = useRef({ x: 0, y: 0, w: DEFAULT_WIDTH, h: DEFAULT_HEIGHT })

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const errorTimeoutRef = useRef<number | null>(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const fetchModels = useCallback(async () => {
    setModelStatus('loading')

    try {
      const { models: modelNames, defaultModel } = await ChatbotService.getModels()

      setModels(modelNames)
      setCurrentModel((previousModel) => {
        if (previousModel && modelNames.includes(previousModel)) {
          return previousModel
        }

        return defaultModel
      })

      setModelStatus(defaultModel ? 'connected' : 'disconnected')
    } catch {
      setModelStatus('disconnected')
      setModels([])
      setCurrentModel('')
    }
  }, [])

  const showError = useCallback((message: string) => {
    setError(message)

    if (errorTimeoutRef.current !== null) {
      window.clearTimeout(errorTimeoutRef.current)
    }

    errorTimeoutRef.current = window.setTimeout(() => {
      setError('')
      errorTimeoutRef.current = null
    }, 5000)
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping, scrollToBottom])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  useEffect(() => {
    void fetchModels()
  }, [fetchModels])

  useEffect(() => {
    setSessionId(getStoredSessionId())
    setMessages(loadStoredMessages())
    setIsOpen(loadStoredOpenState())
  }, [])

  useEffect(() => {
    storeMessages(messages)
  }, [messages])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(OPEN_STORAGE_KEY, String(isOpen))
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen && modelStatus === 'disconnected') {
      void fetchModels()
    }
  }, [fetchModels, isOpen, modelStatus])

  useEffect(() => {
    return () => {
      if (errorTimeoutRef.current !== null) {
        window.clearTimeout(errorTimeoutRef.current)
      }
    }
  }, [])

  // ── Resize logic ──────────────────────────────────────────────────────────
  const handleResizeMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    isResizingRef.current = true
    resizeStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      w: chatSize.width,
      h: chatSize.height,
    }

    const onMouseMove = (ev: MouseEvent) => {
      if (!isResizingRef.current) return
      // Dragging top-left corner: moving left → wider, moving up → taller
      const dx = resizeStartRef.current.x - ev.clientX
      const dy = resizeStartRef.current.y - ev.clientY
      const newW = Math.min(
        720,
        Math.max(320, resizeStartRef.current.w + dx)
      )
      const newH = Math.min(
        window.innerHeight - 140,
        Math.max(420, resizeStartRef.current.h + dy)
      )
      setChatSize({ width: newW, height: newH })
    }

    const onMouseUp = () => {
      isResizingRef.current = false
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
  }, [chatSize])

  const handleOpen = () => {
    if (isOpen) {
      setIsClosing(true)
      window.setTimeout(() => {
        setIsOpen(false)
        setIsClosing(false)
      }, 280)
      return
    }

    setIsOpen(true)
    setError('')

    if (modelStatus === 'disconnected') {
      void fetchModels()
    }
  }

  const addMessage = useCallback((
    role: 'user' | 'bot',
    content: string,
    options?: Pick<Message, 'products' | 'filterSummary' | 'matchType' | 'usedFallback' | 'isComparison'>
  ): Message => {
    const message: Message = {
      id: Date.now().toString() + Math.random().toString(36).slice(2),
      role,
      content,
      timestamp: new Date(),
      ...options,
    }

    setMessages((previousMessages) => [...previousMessages, message])

    return message
  }, [])

  const sendMessage = useCallback(async (text?: string) => {
    const message = (text || input).trim()

    if (!message || isTyping) {
      return
    }

    if (message.length > MAX_PROMPT_LENGTH) {
      showError(`Messages can be up to ${MAX_PROMPT_LENGTH} characters.`)
      return
    }

    addMessage('user', message)
    setInput('')
    setIsTyping(true)
    setError('')

    if (inputRef.current) {
      inputRef.current.style.height = 'auto'
    }

    try {
      const result = await ChatbotService.sendMessage({
        model: currentModel || undefined,
        prompt: message,
        sessionId: sessionId || undefined,
      })

      if (result.sessionId) {
        setSessionId(result.sessionId)

        if (typeof window !== 'undefined') {
          window.localStorage.setItem(SESSION_STORAGE_KEY, result.sessionId)
        }
      }

      addMessage('bot', result.response, {
        products: result.products,
        filterSummary: result.appliedFilterSummary,
        matchType: result.matchType,
        usedFallback: result.usedFallback,
      })
      setModelStatus('connected')

      if (result.model) {
        setCurrentModel(result.model)
        setModels((previousModels) =>
          previousModels.includes(result.model)
            ? previousModels
            : [result.model, ...previousModels]
        )
      }
    } catch (error) {
      showError(getErrorMessage(error, 'Failed to get response. Please try again.'))

      if (models.length === 0) {
        setModelStatus('disconnected')
      }
    } finally {
      setIsTyping(false)
    }
  }, [addMessage, currentModel, input, isTyping, models.length, sessionId, showError])

  // ── Compare mode ──────────────────────────────────────────────────────────
  const handleCompareToggle = useCallback((product: ChatbotProductCard, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    setCompareList((prev) => {
      const alreadyIn = prev.some((p) => p.id === product.id)
      if (alreadyIn) {
        return prev.filter((p) => p.id !== product.id)
      }
      if (prev.length >= MAX_COMPARE_PRODUCTS) {
        setCompareTooltipId(product.id)
        setTimeout(() => setCompareTooltipId(null), 2000)
        return prev
      }
      return [...prev, product]
    })
  }, [])

  const removeFromCompare = useCallback((productId: string) => {
    setCompareList((prev) => prev.filter((p) => p.id !== productId))
  }, [])

  const sendComparison = useCallback(async () => {
    if (compareList.length < 2 || isTyping) return

    const productLines = compareList
      .map((p, i) => `${i + 1}. ${p.name} — ${p.price} DT (${p.brand ?? 'N/A'}, ${p.category ?? 'N/A'}, tier: ${p.performanceTier})`)
      .join('\n')

    const prompt =
      `Compare these ${compareList.length} products side by side. Use this EXACT format in your response:\n\n` +
      `**First**, create a comparison table (markdown table) with columns for each product and rows for: Price, Category, Brand, Performance Tier, Use Case Strength, and Value for Money.\n\n` +
      `**Then**, give a "🏆 Verdict" section saying which is the best overall and which is the best value for money.\n\n` +
      `**Finally**, give a "🎯 Final Recommendation" with a clear bullet point for each product explaining who should buy it.\n\n` +
      `Here are the products:\n${productLines}\n\n` +
      `Use bold, emojis, and markdown formatting to make the response clear and organized.`

    setCompareList([])

    await sendMessage(prompt)
  }, [compareList, isTyping, sendMessage])

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      void sendMessage()
    }
  }

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const element = event.target
    const nextValue = element.value.slice(0, MAX_PROMPT_LENGTH)

    setInput(nextValue)

    if (element.value !== nextValue) {
      element.value = nextValue
    }

    element.style.height = 'auto'
    element.style.height = `${Math.min(element.scrollHeight, 100)}px`
  }

  const clearChat = () => {
    setMessages([])
    setError('')
    setCompareList([])

    const nextSessionId = createSessionId()
    setSessionId(nextSessionId)

    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(MESSAGES_STORAGE_KEY)
      window.localStorage.setItem(SESSION_STORAGE_KEY, nextSessionId)
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <>
      {isOpen && (
        <div
          className={`oggy-chat-window${isClosing ? ' closing' : ''}`}
          style={{ width: chatSize.width, height: chatSize.height }}
        >
          {/* ── Resize Handle ── */}
          <div
            className="oggy-resize-handle"
            onMouseDown={handleResizeMouseDown}
            title="Drag to resize"
          >
            <ResizeIcon />
          </div>

          {/* ── Header ── */}
          <div className="oggy-header">
            <div className="oggy-header-orb oggy-header-orb-1" />
            <div className="oggy-header-orb oggy-header-orb-2" />

            <div className="oggy-avatar">
              <BotIcon size={22} />
            </div>

            <div className="oggy-header-info">
              <p className="oggy-header-name">Oggy AI</p>
              <div className="oggy-header-status">
                <span className="oggy-status-dot" />
                {modelStatus === 'connected'
                  ? 'Online - Ready to help'
                  : modelStatus === 'loading'
                  ? 'Connecting...'
                  : 'Offline'}
              </div>
            </div>

            <div className="oggy-header-actions">
              <button className="oggy-header-btn" onClick={clearChat} title="Clear chat">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                </svg>
              </button>
              <button className="oggy-header-btn" onClick={handleOpen} title="Close">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* ── Model Bar ── */}
          <div className="oggy-model-bar">
            <span className="oggy-model-label">Model</span>
            <select
              className="oggy-model-select"
              value={currentModel}
              disabled={modelStatus === 'loading' || models.length === 0}
              onChange={(event) => {
                setCurrentModel(event.target.value)
                setModelStatus(event.target.value ? 'connected' : 'disconnected')
              }}
            >
              {models.length === 0 && (
                <option value="">
                  {modelStatus === 'loading' ? 'Loading models...' : 'Auto-select on send'}
                </option>
              )}
              {models.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
            <span className={`oggy-model-status ${modelStatus}`} />
          </div>

          {/* ── Error Banner ── */}
          {error && (
            <div className="oggy-error">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
              {error}
            </div>
          )}

          {/* ── Messages ── */}
          <div className="oggy-messages">
            {messages.length === 0 && !isTyping ? (
              <div className="oggy-welcome">
                <div className="oggy-welcome-icon">
                  <BotIcon size={24} />
                </div>
                <h3 className="oggy-welcome-title">Hey! I&apos;m Oggy</h3>
                <p className="oggy-welcome-desc">
                  Your AI assistant for PC builds, product recommendations, and tech support. How can I help?
                </p>
                <div className="oggy-suggestions">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      className="oggy-suggestion"
                      onClick={() => void sendMessage(suggestion)}
                    >
                      {suggestion}
                    </button>
                  ))}
                  <button
                    className="oggy-suggestion compare-hint"
                    onClick={() => void sendMessage('Show me some laptops so I can compare them')}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
                    </svg>
                    Compare products
                  </button>
                </div>
              </div>
            ) : (
              <>
                {messages.map((message) => (
                  <div key={message.id} className={`oggy-msg ${message.role === 'user' ? 'user' : 'bot'}`}>
                    <div className="oggy-msg-avatar">
                      {message.role === 'bot' ? <BotIcon size={16} /> : USER_AVATAR}
                    </div>
                    <div className="oggy-msg-content">
                      <div className={`oggy-msg-bubble${message.isComparison ? ' comparison-result' : ''}`}>
                        {message.role === 'bot' ? (
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
                        ) : (
                          message.content
                        )}
                      </div>
                      {message.role === 'bot' && (message.filterSummary?.length || message.usedFallback) ? (
                        <div className="oggy-msg-meta">
                          {message.matchType && message.matchType !== 'none' && (
                            <span className={`oggy-result-badge ${message.matchType}`}>
                              {message.matchType === 'exact' ? 'Exact match' : 'Closest alternatives'}
                            </span>
                          )}
                          {message.filterSummary?.map((item) => (
                            <span key={`${message.id}-${item}`} className="oggy-filter-chip">
                              {item}
                            </span>
                          ))}
                          {message.usedFallback && (
                            <span className="oggy-fallback-chip">Backend fallback</span>
                          )}
                        </div>
                      ) : null}

                      {/* Product Cards */}
                      {message.role === 'bot' && message.products && message.products.length > 0 ? (
                        <div className="oggy-product-list">
                          {message.products.map((product) => {
                            const inCompare = compareList.some((p) => p.id === product.id)
                            const showMaxTooltip = compareTooltipId === product.id

                            return (
                              <div key={product.id} style={{ position: 'relative' }}>
                                <Link
                                  className={`oggy-product-card${inCompare ? ' in-compare' : ''}`}
                                  href={product.url}
                                >
                                  <div className="oggy-product-media">
                                    {product.imageUrl ? (
                                      <img src={product.imageUrl} alt={product.name} className="oggy-product-image" />
                                    ) : (
                                      <div className="oggy-product-placeholder">
                                        <BotIcon size={20} />
                                      </div>
                                    )}
                                  </div>
                                  <div className="oggy-product-body">
                                    <div className="oggy-product-top">
                                      <p className="oggy-product-name">{product.name}</p>
                                      <span className="oggy-product-price">{product.price} DT</span>
                                    </div>
                                    <p className="oggy-product-sub">
                                      {[product.brand, product.category].filter(Boolean).join(' | ') || 'Catalog item'}
                                    </p>
                                    <div className="oggy-product-bottom">
                                      <span className={`oggy-stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                                      </span>
                                      <span className="oggy-score">Score {product.score}</span>
                                    </div>
                                    {product.matchReasons.length > 0 && (
                                      <div className="oggy-reason-list">
                                        {product.matchReasons.map((reason) => (
                                          <span key={`${product.id}-${reason}`} className="oggy-reason-chip">
                                            {reason}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>

                                  {/* Compare Toggle */}
                                  <button
                                    className={`oggy-compare-toggle${inCompare ? ' active' : ''}`}
                                    onClick={(e) => handleCompareToggle(product, e)}
                                    title={inCompare ? 'Remove from comparison' : 'Add to comparison'}
                                  >
                                    {inCompare ? '✓' : '+'}
                                  </button>
                                </Link>

                                {/* Max 2 tooltip */}
                                {showMaxTooltip && (
                                  <div
                                    style={{
                                      position: 'absolute',
                                      top: 8,
                                      right: 36,
                                      background: 'var(--foreground)',
                                      color: 'var(--background)',
                                      fontSize: 10,
                                      fontWeight: 700,
                                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                                      padding: '4px 8px',
                                      borderRadius: 8,
                                      whiteSpace: 'nowrap',
                                      zIndex: 10,
                                      pointerEvents: 'none',
                                    }}
                                  >
                                    Max {MAX_COMPARE_PRODUCTS} products
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      ) : null}

                      <span className="oggy-msg-time">{formatTime(message.timestamp)}</span>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="oggy-typing">
                    <div className="oggy-typing-avatar">
                      <BotIcon size={16} />
                    </div>
                    <div className="oggy-typing-bubble">
                      <span className="oggy-typing-dot" />
                      <span className="oggy-typing-dot" />
                      <span className="oggy-typing-dot" />
                    </div>
                  </div>
                )}
              </>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* ── Compare Bar ── */}
          {compareList.length > 0 && (
            <div className="oggy-compare-bar">
              <span className="oggy-compare-bar-label">Compare</span>
              <div className="oggy-compare-thumbs">
                {compareList.map((p) => (
                  <div key={p.id} className="oggy-compare-thumb">
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.name} className="oggy-compare-thumb-img" />
                    ) : (
                      <div className="oggy-compare-thumb-img" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-red)' }}>
                        <BotIcon size={12} />
                      </div>
                    )}
                    <span className="oggy-compare-thumb-name">{p.name}</span>
                    <button
                      className="oggy-compare-thumb-remove"
                      onClick={() => removeFromCompare(p.id)}
                      title="Remove"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <button
                className="oggy-compare-now-btn"
                onClick={() => void sendComparison()}
                disabled={compareList.length < 2 || isTyping}
                title={compareList.length < 2 ? 'Select at least 2 products' : `Compare ${compareList.length} products`}
              >
                {compareList.length < 2 ? `Pick ${2 - compareList.length} more` : `Compare ${compareList.length} ✦`}
              </button>
            </div>
          )}

          {/* ── Input Area ── */}
          <div className="oggy-input-area">
            <div className="oggy-input-row">
              <div className="oggy-input-wrap">
                <textarea
                  ref={inputRef}
                  className="oggy-input"
                  value={input}
                  maxLength={MAX_PROMPT_LENGTH}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask Oggy anything..."
                  rows={1}
                />
              </div>
              <button
                className="oggy-send-btn"
                onClick={() => void sendMessage()}
                disabled={!input.trim() || isTyping}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </div>
            <div className="oggy-input-footer">
              <span className="oggy-powered">
                <span className="oggy-powered-dot" />
                Powered by Sofflex AI
              </span>
              {input.length > 0 && (
                <span className="oggy-char-count">{input.length}/{MAX_PROMPT_LENGTH}</span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── FAB Button ── */}
      <button
        className={`oggy-fab${isOpen ? ' open' : ''}`}
        onClick={handleOpen}
        aria-label={isOpen ? 'Close chat' : 'Open Oggy AI chat'}
        id="oggy-chat-fab"
      >
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <>
            <BotIcon size={26} />
            <span className="oggy-fab-badge" />
          </>
        )}
      </button>
    </>
  )
}
