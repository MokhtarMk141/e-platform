# Final Year Project Presentation - PFE Structure Version

Total target time: about 15 minutes  
Spoken presentation: about 9 to 9.5 minutes  
Realization/demo video: about 5 minutes  
Language: English

This version follows the same common structure as the old PFE presentations:

1. Introduction
2. Analysis and Specification of Needs
3. Design
4. Realization
5. Conclusion and Perspectives

---

## Slide 1 - Title Page

**Slide content**
- Tunisian Republic / Ministry / ISET Sfax
- Design and Development of a Smart E-commerce Platform
- Prepared by: Bessem and Mokhtar
- Internship company: Sofflex
- Supervised by: academic and company supervisors

**Speaker: Bessem - 20 seconds**

Good morning respected jury members, teachers, and everyone present.

We are pleased to present our final year project entitled **"Design and Development of a Smart E-commerce Platform."**

This project was carried out by **Bessem and Mokhtar** during our internship at **Sofflex**.

---

## Slide 2 - Presentation Plan

**Slide content**
1. Introduction
2. Analysis and Specification of Needs
3. Design
4. Realization
5. Conclusion and Perspectives

**Speaker: bessem - 20 seconds**

Our presentation is divided into five main parts.

First, we will introduce the project context, the problem, the proposed solution, and the sprint planning.

Then, we will present the analysis and specification of needs. After that, we will move to the design part.

Next, we will show the realization through a demo video. Finally, we will finish with the conclusion and future perspectives.

---

# 1. Introduction

## Slide 3 - Introduction

**Slide content**
- Host company: Sofflex
- Project domain: e-commerce
- Objective: smart and complete online store
- Main idea: improve customer experience and administration

**Speaker: Bessem - 40 seconds**


Our internship was carried out at **Sofflex**, a Tunisian IT company based in Sfax. Sofflex works in web and mobile development, UX/UI design, artificial intelligence services, and software engineering.

Our project belongs to the e-commerce domain. The main objective was to design and develop a smart platform that supports both sides of an online store.

On one side, the platform helps customers browse products, place orders, and receive assistance. On the other side, it helps administrators manage products, orders, customers, promotions, content, and analytics.

---

## Slide 4 - Problem Statement


**Speaker: Mokhtar - 45 seconds**

Have you ever tried to buy a product online and spent too much time comparing options without knowing which one is the best choice?

This is a common problem in many e-commerce platforms. Customers face difficulty comparing products across specifications, prices, brands, and reviews. In addition, many platforms are not clear or easy to use, which makes navigation and product discovery confusing and time-consuming.

On the other side, store administrators need a system to manage everything, including products, stock, orders, customers, and promotions, efficiently.

Another challenge is the use of AI in e-commerce. If AI is not well controlled, it may generate incorrect or misleading information, especially if it relies on external internet data, which can damage user trust.

These are the problems we aimed to solve.


---

## Slide 5 - Proposed Solution

**Slide content**
- Customer storefront
- Administration dashboard
- Cart, checkout, Stripe, Cash on Delivery
- AI assistant: Oggy
- AI description generation
- Reviews, homepage management, analytics

**Speaker: mokthar  - 45 seconds**


To solve these challenges, we developed an intelligent and easy-to-use e-commerce platform.

The platform provides a clear and user-friendly interface that makes navigation and product discovery simple and intuitive.
We integrated an AI-powered assistant that recommends products, compares alternatives, and explains their differences to help users choose the best option.
 
we  also includes a smart product comparison system that helps users compare products based on price, specifications, brands, and reviews, making purchasing decisions faster and easier.


To ensure reliability, the AI assistant does not use internet data. It only relies on verified information from our internal database, such as product prices, availability, and specifications, ensuring accurate and controlled responses.

---

## Slide 6 - Sprint Planning

**Slide content**
- Scrum methodology
- Sprint 1: foundation, authentication, catalog
- Sprint 2: cart, checkout, payment, administration
- Sprint 3: AI, reviews, homepage, analytics

**Speaker: Mokhtar - 40 seconds**

We adopted the **Scrum methodology** because it allowed us to develop the platform step by step and validate each part progressively.

The project was divided into three main sprints.

In **Sprint 1**, we built the technical foundation, authentication, profile management, and catalog browsing.

In **Sprint 2**, we developed cart management, checkout, Stripe payment, Cash on Delivery, order tracking, promotions, and the main admin pages.

In **Sprint 3**, we added Oggy assistant, AI-generated descriptions, homepage management, reviews, and analytics.

---

# 2. Analysis and Specification of Needs

## Slide 7 - Identification of Actors

**Slide content**
- Visitor
- Customer
- Administrator
- External actors: Stripe, email service, AI service

**Speaker: Bessem - 35 seconds**

In the analysis phase, we identified the main actors of the system.

The **visitor** can browse products, view details, search, filter, and use the assistant.

The **customer** can register, log in, manage the profile, manage the cart, place orders, choose a payment method, view order history, and add reviews.

The **administrator** manages the store through the back-office.

We also have external actors: **Stripe** for online payment, the **email service** for notifications, and the **AI service** for intelligent features.

---

## Slide 8 - Main Use Cases

**Slide content**
- Customer: browse, search, cart, checkout, orders, reviews, AI assistant
- Administrator: manage catalog, orders, customers, promotions, homepage, analytics
- Mention global use case diagram

**Speaker: Mokhtar - 40 seconds**

The global use case diagram summarizes the main functions of the platform.

For the customer side, the main use cases are browsing the catalog, viewing product details, searching and filtering, managing the cart, placing orders, paying online or by Cash on Delivery, tracking orders, writing reviews, and using the AI assistant.

For the administrator side, the main use cases are managing products, categories, brands, promotions, coupons, orders, customers, homepage content, reviews, and analytics.

This analysis helped us define the functional scope before implementation.

---

## Slide 9 - Non-Functional Needs

**Slide content**
- Security
- Performance
- Reliability and data consistency
- Maintainability
- Usability and responsive interface

**Speaker: Bessem - 35 seconds**

We also defined non-functional needs.

Security was important because the platform handles accounts, administrator access, orders, and payment flow.

Reliability and data consistency were also essential, especially for stock updates, cart conversion, orders, and payment confirmation.

We also focused on maintainability through a modular structure, usability through clear interfaces, and responsive design for different screen sizes.

---

# 3. Design

## Slide 10 - Physical Architecture

**Slide content**
- Browser
- Next.js frontend
- Express.js backend
- PostgreSQL database
- External services: Stripe, email, AI
- Docker Compose

**Speaker: Mokhtar - 40 seconds**

For the physical architecture, the user accesses the platform from a browser.

The browser communicates with the **Next.js frontend**, which sends API requests to the **Express.js backend**.

The backend communicates with the **PostgreSQL database** through **Prisma ORM**. It also communicates with external services: Stripe for payment, the email service for notifications, and the AI service for intelligent features.

During development, the main services were organized with **Docker Compose**.

---

## Slide 11 - Software Architecture

**Slide content**
- Frontend layer
- Backend REST API
- Controllers, services, data access
- Prisma ORM
- Role-based access control

**Speaker: Bessem - 40 seconds**

For the software architecture, we separated the frontend and backend.

The frontend contains the customer interface and the administrator dashboard.

The backend exposes REST APIs and is organized around controllers, services, and data access logic. This separation makes the project easier to maintain and extend.

For database access, we used Prisma ORM. For authorization, we used role-based access control so that administrator routes are protected.

---

## Slide 12 - Authentication and Security

**Slide content**
- bcrypt password hashing
- JWT access tokens
- Refresh tokens
- Protected routes
- Admin role control

**Speaker: Mokhtar - 35 seconds**

Security was one of the main design points.

Passwords are hashed using **bcrypt** before being stored in the database.

Authenticated routes use **JWT access tokens**, and the session is managed with refresh tokens.

We also protected administrator routes using role-based access control. This ensures that only authorized users can access the back-office features.

---

## Slide 13 - Tools and Technologies Used

**Slide content**
- Next.js
- Express.js
- PostgreSQL
- Prisma ORM
- Docker
- Stripe
- AI service
- Postman

**Speaker: Bessem - 35 seconds**

For the technologies, we used **Next.js** for the frontend and **Express.js** for the backend.

We used **PostgreSQL** as the database and **Prisma ORM** for data access.

We used **Docker** to organize the development environment, **Stripe** for online payment, an **AI service** for intelligent features, and **Postman** to test the backend APIs.

---

# 4. Realization

## Slide 14 - Realization / Demo Video

**Slide content**
- Realization: Platform Demonstration
- Video duration: about 5 minutes
- Demo order:
  1. Homepage and catalog
  2. Search, filters, product details
  3. Authentication/profile
  4. Cart and checkout
  5. Stripe/Cash on Delivery order flow
  6. Admin dashboard
  7. Oggy assistant and AI Fill Description
  8. Reviews, homepage editor, analytics

**Speaker: Mokhtar - 15 seconds before video**

Now, we will move to the realization part.

In this video, we will demonstrate the main features developed during the three sprints, from the customer storefront to the administrator dashboard and intelligent features.

**Play the 5-minute video.**

**Optional short narration during the video**

Here we can see the homepage, product catalog, search, filters, and product details.

Now we show authentication, cart management, checkout, and payment choices.

On the administrator side, we show product, order, customer, and promotion management.

Finally, we demonstrate Oggy assistant, AI description generation, reviews, homepage management, and analytics.

---

## Slide 15 - Testing and Validation

**Slide content**
- Postman API tests
- Authentication and protected routes
- Cart, checkout, orders
- Reviews and ratings
- Manual UI validation

**Speaker: Bessem - 30 seconds**

To validate the realization, we used both API testing and manual interface testing.

With **Postman**, we tested authentication, protected routes, product retrieval, cart operations, checkout, orders, and reviews.

We also validated the main user workflows through the interface, from browsing products to placing orders and managing data in the administrator dashboard.

---

# 5. Conclusion and Perspectives

## Slide 16 - Conclusion and Perspectives

**Slide content**
Conclusion:
- Complete smart e-commerce platform
- Customer storefront and admin dashboard
- Secure authentication and payment
- AI connected to real catalog

Perspectives:
- Advanced recommendations
- More detailed analytics
- Delivery tracking
- Multilingual AI assistant
- Production deployment and monitoring



To conclude, this project allowed us to design and develop a complete smart e-commerce platform.

We implemented the customer storefront, administrator dashboard, authentication, catalog, cart, checkout, payment, orders, promotions, reviews, homepage management, analytics, and AI features.

The project helped us improve our skills in full-stack development, API design, database modeling, Docker deployment, Stripe integration, security, and AI service integration.

As perspectives, we can add a more advanced recommendation system, improve the analytics dashboard, add delivery tracking, make the AI assistant multilingual, and prepare the platform for production deployment with monitoring and automated testing.

---

## Slide 17 - Thank You

**Slide content**
- Thank you for your attention
- Questions?

**Speaker: Bessem - 10 seconds**

Thank you for your attention.

We are now ready to answer your questions.

---


This structure is closer to the old PFE examples because the plan has the same five academic parts and the slides follow the same order: introduction, problem, solution, planning, actors, use cases, non-functional needs, design, tools, realization, conclusion, and perspectives.
