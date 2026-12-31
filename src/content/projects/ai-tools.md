---
title: "AI, LLMs and YCombinator"
summary: "How my career took a turn after I joined YCombinator"
description: "How I built chat.dev as founding engineer: a chatbot that could call any API, months after ChatGPT came out."
image: ../../assets/images/chatdev/sequoia.png
imageAlt: "Sequoia's LLM API stack chart, with Anarchy circled under Frameworks"
background: "#3498db"
text: white
order: 3
---

## The Idea

In January 2023, just before I joined Pulze.ai, I was developing a ChatGPT-like tool which later gave me the expertise to join Pulze.ai and help it morph into what it would become (a semantic LLM routing).

Chat.dev was a very novel thing: Just three months after the initial release of ChatGPT, and less than a month since I joined, this tiny company, with me as a Founding Engineer and its only developer, and with ChatGPT being still a little too unprepared for the changes it would bring into the world... we decided to add _custom tools_ on top of its LLM capabilities, so it could finally be useful.\
At that time, ChatGPT did not know the date, it even messed up the current year, and it had very little awareness of what's recent and what's not. And, it would hallucinate a great deal.

Our idea was ambitious: If this LLM can read and create JSON-formatted objects... could it pick up an API from a list of options, and construct the right JSON?\
I was too new in the world of AI to understand all of these new words: Embedding? Semantic caching? Fine tuning? Imagine... RAG wasn't a word yet!

But I believed, as did the cofounders, that with some clever steps it was possible.

## Our first comercially viable working product

Let's first see the result! (This is James, the cofounder)

<video controls preload="none" poster="/videos/chatdev-demo.jpg" src="/videos/chatdev-demo.mp4"></video>

Sequoia Capital

In February 2023, Sequoia Capital featured chat.dev as one of the rising tools in the emerging LLM market, alongside LangChain and Llamaindex (both, unlike chat.dev, have now become successfull Series A companies as of 2025).

![Sequoia's LLM API stack chart, with Anarchy circled under Frameworks](../../assets/images/chatdev/sequoia.png)

While the tool was promising, the company was not, and I was offered an opportunity at Pulze.ai, building a semantic LLM response tool -- which used the most suitable model for the prompt, based on user-defined parameters (cheaper / faster / better model) and what our internal scoring returned.

## How it works, behind the scenes

Here's a step-by-step explanation of the process that happens in the backend. The example below will require ~6-8 OpenAI calls:

1.  Create a new bot
2.  Define the APIs you want. These must be descriptive (to allow the LLM to figure out which one to use)
    1.  Add the URL
    2.  Define the fix parameters (e.g. token) and the variable ones (e.g. user query)
    3.  Add a clear description
3.  Ask the bot!
    1.  The bot will try to split the question, if it's multihop ("I'm looking for a Thai restaurant next to 123 Street. Do I need an umbrella?"), otherwise will just tackle it
    2.  The system will split the question into two, and feed the first one to the LLM
    3.  The system prompts the bot: "Here's a list of APIs: #1 \[...\], #2 \[...\]" (each with its description) "... and here's the question: \[...\]. Do you need a tool to answer the question, or can you do it from memory?" (This needed many iterations to work, but HTML + Fine-tunning did the trick!)
    4.  The bot will first realise that the Yelp API is perfect to find the restaurant, and will return "1." (or whatever the ID of the API is)
    5.  We prompt the LLM to come up with the JSON payload for the API
    6.  We do the request to the API
    7.  We feed the response back to the LLM. "The answer to \[...\] is this JSON: \[...\]. Using this information, answer the main question: \[...\]"
    8.  (If multihop:)
        1.  The bot will use the response from the first API (234 5th Avenue, San Francisco) and realise that the second question is asking for the weather
        2.  A request to the Weather API with the correct address will be sent, returning a JSON which the LLM understands is raining
    9.  We have our response. We make sure it's human readable by sending all the info to the LLM and asking for a human response.
4.  The bot will respond "There's a Thai restaurant at 234 5th Avenue. It's raining, so better be prepared!"

## Example APIs

![Setting up a news API as a tool in chat.dev](../../assets/images/chatdev/1.png)

![Setting up a flight search API as a tool in chat.dev](../../assets/images/chatdev/2.png)

![Setting up a weather forecast API as a tool in chat.dev](../../assets/images/chatdev/3.png)

![Creating a new bot in chat.dev](../../assets/images/chatdev/bot.png)
