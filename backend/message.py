import re

MESSAGES = {
    "greeting": "Hello. Tell us what you are building, or ask about CRMs, HRMS, billing systems, apps, AI or websites.",
    "contact": "Email voyagertalk@gmail.com and we will reply within one working day. You can also use the contact page for studio details.",
    "pricing": "Every project is scoped separately. Share what you need and a rough budget, and we will help you shape it. Email voyagertalk@gmail.com.",
    "timeline": "We reply within one working day. After that we agree on scope, timeline and budget before work starts.",
    "crm": "We build custom CRMs around how your sales team already works. Tell us what you use today and what is not working.",
    "hrms": "We build HRMS for hiring, attendance, leave and payroll in one system your HR team controls.",
    "billing": "We build billing systems for invoices, payments and records, shaped around the way you bill.",
    "mobile": "We build iOS and Android apps for customers or teams in the field. Tell us who will use it and what it needs to do.",
    "ai": "We build AI-integrated apps, custom AI on your data, and add search, chat or automation to software you already run.",
    "website": "We design and build websites that are fast, clear and easy to update. Tell us what the site needs to achieve.",
    "services": "We build CRMs, HRMS, billing systems, mobile apps, AI-integrated apps, websites, brand identity, brand creatives, and manage X and LinkedIn.",
    "fallback": "Thanks, that helps. For a detailed reply, email voyagertalk@gmail.com with a few details about your project. We reply within one working day.",
}


# shortcut: replies use keyword matching, not an LLM; replace with the Ollama/RAG pipeline when ready.
def reply_to(message: str) -> str:
    text = message.lower()

    if re.search(r"\b(hi|hello|hey)\b", text):
        return MESSAGES["greeting"]

    if re.search(r"\b(email|contact|human|person|call|phone|talk|meet)\b", text):
        return MESSAGES["contact"]

    if re.search(r"\b(price|pricing|cost|budget|quote|estimate)\b", text):
        return MESSAGES["pricing"]

    if (
        re.search(r"\b(time|timeline|deadline|start|fast|quick|week|month)\b", text)
        or "how long" in text
    ):
        return MESSAGES["timeline"]

    if re.search(r"\b(crm|sales|lead)\b", text):
        return MESSAGES["crm"]

    if re.search(r"\b(hrms|hr|payroll|attendance|leave)\b", text):
        return MESSAGES["hrms"]

    if re.search(r"\b(billing|invoice|invoices|payment|payments)\b", text):
        return MESSAGES["billing"]

    if re.search(r"\b(mobile|app|apps|ios|android)\b", text):
        return MESSAGES["mobile"]

    if re.search(r"\b(ai|automation|chatbot|llm|data)\b", text):
        return MESSAGES["ai"]

    if re.search(r"\b(website|websites|web|landing)\b", text):
        return MESSAGES["website"]

    if re.search(r"\b(service|services|build|offer|work)\b", text) or "what do you" in text:
        return MESSAGES["services"]

    return MESSAGES["fallback"]
