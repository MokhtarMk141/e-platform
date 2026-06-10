# Final Year Project Presentation Speech

Language: English

---

## Slide 1 - Title Page

**Speaker: Bessem**

Good morning respected jury members, teachers, and everyone present.

We are pleased to present our final year project entitled **"Design and Development of a Smart E-commerce Platform."**

This project was prepared by **Bessem and Mokhtar** as part of our internship at **Sofflex**, and it was supervised by our academic and professional supervisors.

---

## Slide 2 - Presentation Plan

**Slide content**
1. Introduction
2. Analysis and Specification of Needs
3. Conception
4. Realization
5. Conclusion and Perspectives

**Speaker: moktar**

We will start with the project context and the problem we addressed.

Then, we will move to the analysis and specification of needs, where we identify the actors and the main use cases of the platform.

After that, we will present the conception part, including the project architecture, the deployment diagram, the class diagram, security, and the AI architecture.

Next, we will show the realization through a demo video and testing validation.

Finally, we will close with the conclusion and future perspectives.

---

# 1. Introduction

## Slide 3 - Project Context

**Speaker: Bessem**

Our internship took place at **Sofflex**, a Tunisian IT company based in Sfax, founded in 2019.

Sofflex works in several areas including web and mobile development, UX/UI design, desktop applications, and artificial intelligence services. The company also provides creative services and digital solution engineering.

During this internship, our mission was to **design and develop a smart e-commerce platform from scratch**. The goal was to build a complete, modern, and scalable online shopping system enhanced with intelligent features.

---

## Slide 4 - Problem Statement

**Speaker: Bessem**

Have you ever tried to buy a product online and spent too much time comparing options without knowing which one is the best choice?

This is a common problem in many e-commerce platforms. Customers face difficulty comparing products across specifications, prices, brands, and reviews. In addition, many platforms are not clear or easy to use, which makes navigation and product discovery confusing and time-consuming.



One of the key problems in AI e-commerce assistants is inaccurate or outdated product information, where the system may show wrong prices, unavailable items, or outdated offers due to poor synchronization with real-time data. Another important issue is the lack of clear explanation (explainability), meaning the AI often recommends products without telling users why they were chosen, which reduces trust and makes it harder for customers to understand or compare options effectively.

These are the problems we aimed to solve.

---

## Slide 5 - Proposed Solution

**Speaker: Bessem**

To solve these challenges, we developed an intelligent and easy-to-use e-commerce platform.

The platform provides a clear and user-friendly interface that makes navigation and product discovery simple and intuitive.

It also includes a smart product comparison system that helps users compare products based on price, specifications, brands, and reviews, making purchasing decisions faster and easier.

We integrated an AI-powered assistant that recommends products, compares alternatives, and explains their differences to help users choose the best option.

To ensure reliability, the AI assistant does not use internet data. It only relies on verified information from our internal database, such as product prices, availability, and specifications, ensuring accurate and controlled responses.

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

## Slide 7 - Identification of Actors

**Speaker: Mokhtar**

In our system, we can notify three main user roles. These are those as a model and administrator. In addition, the platform includes several external services, including strip or payment processing and email services for notifications and other external services for customer assistance.
---

## Slide 8 - General Use Case Diagram / Main Use Cases

**Speaker: Mokhtar**

After identifying the actors, we defined the main use cases of the system.

The general use case diagram illustrates the full functional scope of the platform.

For the visitor and customer side, the main use cases include browsing the catalog, viewing product details, searching and filtering products, managing the cart, registering, logging in, placing orders, choosing Stripe or Cash on Delivery, viewing order history, writing reviews, and interacting with the AI assistant.

For the administrator side, the main use cases include managing the catalog, categories, brands, promotions, homepage content, customers, orders, reviews, and analytics.

The diagram also shows the relation with external services. Stripe processes online payments, the Email Service sends notifications such as order confirmation and password reset emails, and the AI Service supports chatbot answers, product comparison, and product description generation.

This analysis helped us define the functional needs before moving to the conception of the system.

---

# 3. Conception

## Slide 9 - Project Architecture

**Speaker: Bessem**

For the project architecture, we designed the platform as a full-stack web application divided into clear layers.

The first layer is the **Next.js frontend**, which contains both the customer storefront and the administrator dashboard.

The second layer is the **Express.js backend**, which exposes REST APIs and contains the business logic of the platform.

The third layer is the **PostgreSQL database**, accessed through **Prisma ORM**. Prisma helped us manage database models, relations, queries, and migrations.

The backend also communicates with external services such as **Stripe** for payment, an **email service** for notifications, and an **AI service** for intelligent features.

This architecture separates the user interface, the business logic, the data layer, and the external integrations.


## Slide 11 - Class Diagram

**Speaker: bessem**

After the deployment view, we present the class diagram of the platform.

This diagram helps us move from functional needs to a more technical view of the system data.

It shows the main classes used in the project, such as **User**, **Product**, **Category**, **Cart**, **CartItem**, **Order**, **OrderItem**, **Coupon**, **Review**, and **ChatMessage**.

It also shows the relationships between these entities. For example, a user can have a cart, a cart contains several cart items, each cart item is linked to a product, and a user can place several orders.

On the product side, products are organized by categories and can be connected to discounts, reviews, and order items.

For the AI part, the class diagram also includes elements related to chatbot messages, product content generation, reviews, and analytics. This helped us understand how the intelligent features are connected to the real data of the platform.

---

## Slide 12 - Security

**Speaker: moktar**

Security was a key design concern because the platform handles user accounts, administrator access, orders, payment flows, and sensitive data.

Passwords are hashed using **bcrypt** before storage.

Authentication relies on **JWT access tokens** for identifying users, and **refresh tokens** stored in httpOnly cookies for session continuity. Refresh tokens are also hashed in the database for added protection.

We implemented **token revocation**, so previous sessions are ended after login, password reset, or password change.

Administrator routes are protected using **role-based access control**, ensuring only authorized users can access the back-office.

We also applied **Zod validation** for request payloads, **rate limiting** on sensitive endpoints, and **Helmet with CORS** for safer HTTP headers.

These choices helped us protect the most sensitive workflows of the platform.

---

## Slide 13 - AI Architecture

**Speaker: Mokhtar**

For the AI architecture, we designed the intelligent features to be connected to the real data of the e-commerce platform.

When a user asks Oggy a question or requests a product comparison, the request is sent from the frontend to the backend API.

Inside the backend, the chatbot service analyzes the request and retrieves relevant information from the database, such as products, prices, promotions, stock, reviews, and specifications.

Then, only verified data is sent to the external AI service. The AI uses this context to generate an answer, a recommendation, or a comparison between products.

This architecture is important because the AI does not answer freely from imagination. It is guided by real catalog data, which makes the responses more reliable and suitable for e-commerce.

The same idea is used in the admin dashboard for AI-generated product descriptions. The administrator provides product information, and the AI helps generate clear and attractive descriptions based on that data.

---

# 4. Realization

## Slide 14 - Platform Demonstration

**Speaker: Mokhtar + Bessem - before video**

Now, we move to the realization part.

In this demo video, we will walk through the main features developed across the three sprints, from the customer storefront to the administration dashboard and the intelligent features.

**Play the 5-minute demo video.**

**Optional narration during the video:**

Here we see the homepage with the hero banner, product catalog, search, filters, and product detail page.

Now we show authentication, cart management, checkout, and payment with Stripe and Cash on Delivery.

On the administrator side, we show product management, order management, customer management, and promotions.

Finally, we demonstrate the Oggy AI assistant with real product suggestions, AI product comparison, AI-generated descriptions, product reviews, homepage management, and the analytics dashboard.

---

# 5. Conclusion and Perspectives

## Slide 15 - Conclusion and Perspectives

Perspectives:
- Advanced recommendation engine
- More detailed analytics
- Delivery tracking integration
- Multilingual AI assistant
- Production deployment and monitoring

**Speaker: Mokhtar**

To conclude, this project allowed us to design and build a complete smart e-commerce platform through three progressive sprints, following the Scrum methodology.

The project helped us develop our skills in **full-stack development**, **API design**, **database modeling**, **Docker environment setup**, **Stripe payment integration**, **security best practices**, **AI service integration**, and **teamwork**.

As perspectives, we would like to add a more advanced recommendation system, improve the analytics with deeper insights, integrate real delivery tracking, make the AI assistant multilingual, and prepare the platform for production deployment with monitoring and automated testing.

---

## Slide 16 - Thank You

**Speaker: Mokhtar**

Thank you for your attention.

We are now ready to answer your questions.
