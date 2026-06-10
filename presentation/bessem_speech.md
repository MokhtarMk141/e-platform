# Bessem Presentation Speech

Language: English

---

## Slide 1 - Title Page

**Speaker: Bessem**

Good morning respected jury members, teachers, and everyone present.

We are pleased to present our final year project entitled **"Design and Development of a Smart E-commerce Platform."**

This project was prepared by **Bessem and Mokhtar** as part of our internship at **Sofflex**, and it was supervised by our academic and professional supervisors.

---

# 1. Introduction
## Slide 3 - Project Context

**Speaker: Bessem**

Our internship took place at **Sofflex**, a Tunisian IT company based in Sfax, founded in 2019.

Sofflex works in several areas including web and mobile development, UX/UI design, desktop applications, and artificial intelligence services. The company also provides creative services and digital solution engineering.

During this internship, our mission was to **design and develop a smart e-commerce platform from scratch**. The goal was to build a complete, modern, and scalable online shopping system enhanced with intelligent features.

---

## Slide 5 - Proposed Solution

**Speaker: Bessem**

To solve these challenges, we developed an intelligent and easy-to-use e-commerce platform.

The platform provides a clear and user-friendly interface that makes navigation and product discovery simple and intuitive.

It also includes a smart product comparison system that helps users compare products based on price, specifications, brands, and reviews, making purchasing decisions faster and easier.

We integrated an AI-powered assistant that recommends products, compares alternatives, and explains their differences to help users choose the best option.

To ensure reliability, the AI assistant does not use internet data. It only relies on verified information from our internal database, such as product prices, availability, and specifications, ensuring accurate and controlled responses.

---

# 2. Analysis and Specification of Needs

## Slide 7 - Identification of Actors

**Speaker: Bessem**

In our system, the use cases are organized into two main parts.

In this use case diagram, we present the main functionalities of the platform and how different actors interact with the system.

We can identify three main user roles: **Visitor**, **Customer**, and **Administrator**.

We also have external services that support the platform, including Stripe for payments, an email service for notifications, and an AI service for recommendations and assistance.

---

## Slide 9 - Class Diagrams

**Speaker: Bessem**

After the general use case diagram, we present the class diagrams of the platform.

These diagrams help us move from functional needs to a more technical view of the system.

They show the main classes used in the project, such as **User**, **Product**, **Category**, **Cart**, **CartItem**, **Order**, **OrderItem**, **Coupon**, **Review**, and **ChatMessage**.

They also show the relationships between these entities. For example, a user can have a cart, a cart contains several cart items, each cart item is linked to a product, and a user can place several orders.

On the product side, products are organized by categories and can be connected to discounts, reviews, and order items.



---

# 3. Design

## Slide 11 - Project Architecture

**Speaker: Bessem**

For the project architecture, we first used **Docker Compose** to organize the development environment.

Docker Compose allowed us to run the platform as a group of connected containers instead of starting each service manually.

Inside Docker, we had several containers.

The first container is the **Next.js frontend**, 

The second container is the **Express.js backend**, which exposes REST APIs and contains the business logic of the platform.

The third container is **PostgreSQL**, which stores the platform data. We accessed the database through **Prisma ORM**, which helped us manage database models, relations, queries, and migrations.

We also used a **pgAdmin** container to inspect and manage the database during development.

The platform also communicates with external services: **Stripe** for online payment, an **email service** for notifications, and an **AI service** for intelligent features.

---

## Slide 13 - Authentication and Security

**Speaker: Bessem**

Security was a key design concern throughout all three sprints.

**Passwords** are hashed using **bcrypt** before storage.

**Authentication** relies on **JWT access tokens** for identifying users, and **refresh tokens** stored in httpOnly cookies for session continuity.

We implemented **token revocation**. Previous sessions are ended after login, password reset, or password change.

**Administrator routes** are protected using **role-based access control**, ensuring only authorized users can access the back-office.

We also applied **Zod validation** for request payloads, **rate limiting** on sensitive endpoints, and **Helmet with CORS** for safer HTTP headers.

---

# 5. Conclusion and Perspectives

## Slide 17 - Conclusion and Perspectives



**Speaker: Bessem**

To conclude, this project allowed us to design and build a complete smart e-commerce platform through three progressive sprints, following the Scrum methodology.

The project helped us develop our skills in **full-stack development**, **API design**, **database modeling**, **Docker environment setup**, **Stripe payment integration**, **security best practices**, **AI service integration**, and **teamwork**.

As perspectives, we would like to add a more advanced recommendation system, improve the analytics with deeper insights, integrate real delivery tracking, make the AI assistant multilingual, and prepare the platform for production deployment with monitoring and automated testing.

