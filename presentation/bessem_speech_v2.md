# Bessem Speech Only

Extracted and improved from `presentation/prentationspeechv2.md`.

---

## Slide 1 - Title Page

Good morning respected jury members, teachers, and everyone present.

Today, we are pleased to present our final year project entitled **"Design and Development of a Smart E-commerce Platform."**

This project was prepared by **Bessem and Mokhtar** during our internship at **Sofflex**, under the supervision of our academic and professional supervisors.

---

## Slide 3 - Project Context

Our internship took place at **Sofflex**, a Tunisian IT company based in Sfax and founded in 2019.

The company works in web and mobile development, UX/UI design, desktop applications, artificial intelligence, and digital solution engineering.

During this internship, our mission was clear: **design and develop a smart e-commerce platform from scratch**.

The objective was to create a complete, modern, and scalable online shopping system, supported by intelligent features.

---

## Slide 4 - Problem Statement

When customers shop online, they often ask one simple question:

**Which product is the best choice for me?**

In many e-commerce platforms, answering this question is difficult. Customers must compare prices, specifications, brands, and reviews by themselves.

This takes time and can make the buying decision confusing.

Administrators also face challenges. They need to manage products, stock, orders, customers, and promotions in an efficient way.

Another important challenge is artificial intelligence. If an AI assistant uses uncontrolled internet information, it can give wrong or misleading answers.

This can reduce user trust.

So, our main problem was to build a platform that helps customers choose better, helps administrators manage better, and keeps AI answers reliable.

---

## Slide 5 - Proposed Solution

To solve these problems, we developed an intelligent and easy-to-use e-commerce platform.

First, we created a clear interface that makes navigation, search, and product discovery simple.

Second, we added a smart product comparison system. It helps users compare products by price, specifications, brand, and reviews.

Third, we integrated an AI assistant. It can recommend products, compare alternatives, and explain the differences between them.

To keep the AI reliable, we limited its answers to verified data from our internal database.

This means the assistant uses real product prices, availability, and specifications from our platform, not uncontrolled internet data.

---

## Slide 9 - Project Architecture

For the project architecture, we designed the platform as a full-stack web application divided into clear layers.

The first layer is the **Next.js frontend**. It includes the customer storefront and the administrator dashboard.

The second layer is the **Express.js backend**. It exposes REST APIs and contains the business logic of the platform.

The third layer is the **PostgreSQL database**, accessed through **Prisma ORM**.

Prisma helped us manage database models, relations, queries, and migrations.

The backend also communicates with external services, such as **Stripe** for payment, an **email service** for notifications, and an **AI service** for intelligent features.

This architecture separates the interface, the business logic, the data layer, and the external integrations.

---

## Slide 11 - Class Diagram

After the deployment view, we present the class diagram of the platform.

This diagram gives a more technical view of the system data.

It shows the main classes of the project, such as **User**, **Product**, **Category**, **Cart**, **CartItem**, **Order**, **OrderItem**, **Coupon**, **Review**, and **ChatMessage**.

It also shows how these classes are connected.

For example, a user can have a cart. A cart contains several cart items. Each cart item is linked to a product. A user can also place several orders.

On the product side, products are organized by categories and connected to discounts, reviews, and order items.

For the AI part, the class diagram includes chatbot messages, product content generation, reviews, and analytics.

This helped us understand how the intelligent features are connected to the real data of the platform.

---

## Slide 14 - Platform Demonstration

Now, we move to the realization part.

In this demo video, we will present the main features developed during the three sprints.

We will start with the customer storefront, then move to the administration dashboard, and finally show the intelligent features.

**Play the 5-minute demo video.**

**Optional narration during the video:**

Here we see the homepage, the hero banner, the product catalog, search, filters, and the product detail page.

Now we show authentication, cart management, checkout, and payment with Stripe and Cash on Delivery.

On the administrator side, we show product management, order management, customer management, and promotions.

Finally, we demonstrate the Oggy AI assistant, including product suggestions, AI product comparison, generated descriptions, product reviews, homepage management, and the analytics dashboard.

---

## Quick Memorization Flow

Use this simple order to memorize the speech:

1. **Title:** We present our smart e-commerce platform.
2. **Context:** Internship at Sofflex, mission from scratch.
3. **Problem:** Customers struggle to choose, admins need control, AI must be reliable.
4. **Solution:** Clear interface, comparison system, trusted AI assistant.
5. **Architecture:** Frontend, backend, database, external services.
6. **Class Diagram:** Main entities and their relationships.
7. **Demo:** Storefront, dashboard, intelligent features.
