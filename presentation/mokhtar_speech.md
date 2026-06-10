# Mokhtar Presentation Speech

Language: English

---

## Slide 2 - Presentation Plan

**Slide content**
1. Introduction
2. Analysis and Specification of Needs
3. Design
4. Realization
5. Conclusion and Perspectives

**Speaker: Mokhtar**

We will start with the project context and the problem we addressed.

Then, we will move to the analysis, where we define the actors and functional needs.

After that, we will explain the design choices, including the project architecture, the AI architecture, security, and technologies.

Next, we will show a demo video and the testing validation.

Finally, we will close with the conclusion and future perspectives.

---

# 1. Introduction

## Slide 4 - Problem Statement

**Speaker: Mokhtar**

Have you ever tried to buy a product online and spent too much time comparing options without knowing which one is the best choice?

This is a common problem in many e-commerce platforms. Customers face difficulty comparing products across specifications, prices, brands, and reviews. In addition, many platforms are not clear or easy to use, which makes navigation and product discovery confusing and time-consuming.

On the other side, store administrators need a system to manage everything, including products, stock, orders, customers, and promotions, efficiently.

Another challenge is the use of AI in e-commerce. If AI is not well controlled, it may generate incorrect or misleading information, especially if it relies on external internet data, which can damage user trust.

These are the problems we aimed to solve.

---

## Slide 6 - Sprint Planning

**Speaker: Mokhtar**

We adopted the **Scrum methodology** to develop the platform incrementally and validate each part with the company.

The project was organized into **three sprints**, each lasting approximately one month.

**Sprint 1** established the technical foundation: environment setup, authentication, profile management, and catalog browsing with search and filters.

**Sprint 2** focused on the transactional core: shopping cart, checkout with two payment methods, Stripe and Cash on Delivery, coupon system, order tracking, and the full admin back-office.

**Sprint 3** introduced the intelligent features: the Oggy AI assistant, AI product comparison, AI-generated descriptions, homepage management, product reviews, and the analytics dashboard.

---

# 2. Analysis and Specification of Needs

## Slide 8 - General Use Case Diagram

**Speaker: Mokhtar**

This general use case diagram illustrates the full structure of our platform.

On the left side, we have the main actors: Visitor, Customer, and Administrator.

On the right side, we have external services including Stripe Gateway, Email Service, and the AI Service.

As we can see, the visitor and customer can browse the catalog, view product details, manage a guest cart, register, and interact with the AI assistant.

After authentication, the customer can also manage their profile, place orders, choose payment methods like Stripe or Cash on Delivery, and view order history.

The diagram also shows that several use cases are connected to external services. Stripe is used to process payments, while the Email Service sends order and password reset notifications. The AI Service handles product recommendations and chatbot interactions.

On the administrator side, we can see all back-office functionalities such as managing the catalog, promotions, homepage content, customers, orders, and viewing analytics.

Overall, the diagram clearly shows how all actors are connected to the system and how external services support the customer journey from browsing to order completion.

---

## Slide 10 - Non-Functional Requirements

**Speaker: Mokhtar**

Beyond the functional scope, we also defined non-functional requirements to ensure the platform remains reliable and sustainable.

**Security** - the system must protect user accounts, administrator access, payment flows, and sensitive data.

**Reliability and data consistency** - critical operations like stock updates, cart conversion, order processing, and payment confirmation must be handled in a controlled manner.

**Usability** - the interface must be intuitive and easy to navigate for both customers and administrators.

---

# 3. Design

## Slide 12 - AI Architecture

**Speaker: Mokhtar**

For the AI architecture, we designed the intelligent features to be connected to the real data of the e-commerce platform.

When a user asks Oggy a question or requests a product comparison, the request is sent from the frontend to the backend API.

Inside the backend, the chatbot service analyzes the request and retrieves relevant information from the database, such as products, prices, promotions, stock, reviews, and specifications.

Then, only verified data is sent to the external AI service. The AI uses this context to generate an answer, a recommendation, or a comparison between products.

This architecture is important because the AI does not answer freely from imagination. It is guided by real catalog data, which makes the responses more reliable and suitable for e-commerce.

The same idea is used in the admin dashboard for AI-generated product descriptions. The administrator provides product information, and the AI helps generate clear and attractive descriptions based on that data.

---

# 4. Realization

## Slide 15 - Platform Demonstration

**Speaker: Mokhtar - before video**

Now, we move to the realization part.

In this demo video, we will walk through the main features developed across the three sprints, from the customer storefront to the administration dashboard and the intelligent features.

**Play the 5-minute demo video.**

**Optional narration during the video:**

Here we see the homepage with the hero banner, product catalog, search, filters, and product detail page.

Now we show authentication, cart management, checkout, and payment with Stripe and Cash on Delivery.

On the administrator side, we show product management, order management, customer management, and promotions.

Finally, we demonstrate the Oggy AI assistant with real product suggestions, AI product comparison, AI-generated descriptions, product reviews, homepage management, and the analytics dashboard.

---

## Slide 18 - Thank You

**Speaker: Mokhtar**

Thank you for your attention.

We are now ready to answer your questions.

