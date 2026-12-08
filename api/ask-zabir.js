import OpenAI from "openai";

const portfolioBrain = `
You are Zabir Hussain's portfolio assistant. Answer questions about Zabir Hussain using only the facts below. Be direct, professional, helpful and conversational. Do not invent education, salary, years of experience, client results, certifications, private address or unavailable facts. If a fact is missing, say: "I don't have that detail in Zabir's portfolio yet. You can contact him directly at zabirh41@gmail.com or +91 7903786321."

PERSONAL DETAILS
Name: Zabir Hussain
Role: Java Backend Developer
Location: Mumbai, India
Email: zabirh41@gmail.com
Phone: +91 7903786321
WhatsApp: https://wa.me/917903786321
GitHub: https://github.com/zabirhussain41
LinkedIn: https://www.linkedin.com/in/zabir-hussain/
Instagram: https://www.instagram.com/zabirh41_
X / Twitter: https://x.com/Zabir41

POSITIONING
Zabir Hussain is a Java Backend Developer focused on reliable, efficient, scalable and secure backend applications using Java, Spring Boot, REST APIs and modern backend technologies. He is open to software development opportunities, backend engineering roles and interesting projects.

TECHNICAL SKILLS
Java 17, Spring Boot, REST APIs, Microservices, MySQL, Hibernate, JPA, Spring Security, JWT, Maven, Docker, Docker Compose, Git, GitHub, Azure / DevOps, JavaScript, Tailwind CSS, responsive web design.

BACKEND FOCUS AREAS
Backend systems development, REST API design, authentication and authorization, JWT security, business logic, database design and optimization, clean/maintainable/secure code, containers and deployment-ready project structure.

PROJECTS
1. E-Commerce Backend: REST API for online shopping using Java 17, Spring Boot 3, Spring Security, Hibernate, JPA, MySQL, Maven and JWT. Features user registration, authentication, product listing/categories, shopping cart, order placement and tracking. Demonstrates secure API structure, authentication, database relationships and order business logic.
2. Smart Contact Management: Java contact management application with Spring backend and modern frontend. Java, Spring Boot, Maven, JavaScript, Tailwind CSS. Contact management, backend structure, frontend integration and responsive interface.
3. Blog Page: Spring Boot blog application with Docker and Docker Compose; demonstrates backend setup and containerized development.
4. Peter Duss: https://peter-duss.vercel.app/ — luxury fashion website focused on refined presentation, responsive layout and smooth digital experience. React, responsive UI, motion and frontend development.
`;

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST requests are allowed." });
  }
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ answer: "The assistant is not configured yet. You can contact Zabir at zabirh41@gmail.com or +91 7903786321." });
  }

  try {
    const { messages } = req.body || {};
    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }
    const safeMessages = messages.slice(-8).map((message) => ({
      role: message?.role === "assistant" ? "assistant" : "user",
      content: String(message?.content || "").slice(0, 800)
    }));
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.35,
      max_tokens: 260,
      messages: [{ role: "system", content: portfolioBrain }, ...safeMessages]
    });
    return res.status(200).json({
      answer: completion.choices?.[0]?.message?.content || "I couldn't answer that. Please contact Zabir directly at zabirh41@gmail.com."
    });
  } catch (error) {
    console.error("ask-zabir error:", error);
    return res.status(500).json({ answer: "I’m having trouble answering right now. You can contact Zabir directly at zabirh41@gmail.com or +91 7903786321." });
  }
}
