---
title: "Geonaut"
summary: "A clean and minimalist blog for travelers"
description: "Geonaut is my travel blog: one selfie and one photo of the place, every week. How it started in 2014 and how it works."
image: ../../assets/images/geonaut/desert.jpg
imageAlt: "Sand dunes under a blue sky"
background: "#f39c12"
text: black
order: 2
link: https://travel.kupfer.es
---

Geonaut started in December 2014 after I met Rick, a fellow traveler who took one picture a week of both himself and what he saw. I decided to expand on his idea and built the first (and very simple) version: Upload two pictures and a title, done.

Finding myself with a lot of free time during my travels, and with the goal to use them for personal development, I decided to create a website _just for this_. The first version was built in _jQuery_, had very basic functionality and looked a bit like this (the two styles to display selfies):

![Two early Geonaut layouts, each pairing a selfie with a photo of the place](../../assets/images/geonaut/geonaut1.png)

The website improved gradually, but it wasn't until I started working at Furniture Hire UK that the big change came: I was required to learn AngularJS for the project we were doing, and nobody could program Javascript (it had always been done through an external company.) Because I liked AngularJS so much I spent many hours at home rebuilding the website to work on this new technology, which helped with code readability / stability on my website and also considerably sped up the development at the company, where there was a general _Wow!_ that I had learnt it so quickly.

---

To upload an image, we first land in a page where we can drag & drop an image, or click and select. Once selected, it will automatically upload and the form will appear.

![Upload screen with a blurred preview, a progress bar and the time remaining](../../assets/images/geonaut/uploading.gif)

The upload process uses _Flow.js_ and an algorithm of mine that simulates continuous progress while giving you an accurate time remaining estimate.

Once uploaded, the system uses the Coordinates and Date of the image to provide a suggestion for the user, it autocompletes the place and shows the marker in the map. After all the data has been entered, the user can save and the post will be immediately visible in the user's page and the homepage.

<div class="wide">

![Map of north-west Africa with a photo marker on Sahara Desert, Morocco](../../assets/images/geonaut/map.png)

</div>

To display in an aesthetically pleasing way, PHP detects the predominant color in the image and uses that for both the shadow and the background-color

<div class="wide">

![Geonaut post from the Sahara with a sand-coloured background and shadow](../../assets/images/geonaut/shadows.png)

</div>

Additionally, the profile pages (for each user) contains generic information and for logged-in users it allows you to follow other users

![Profile of @sarah with the Follow button circled](../../assets/images/geonaut/follow-help.png)

![Profile of @nico with 297 pictures, 4 followers and 2 following](../../assets/images/geonaut/follow.png)

### Notifications

Another important section is Notifications. Notifications are pulled every 10 seconds, and are triggered when a user I follow posts a link and when any user likes or comments one of my posts. (Sadly my server doesn't support websockets)

![List of notifications showing who liked which selfie](../../assets/images/geonaut/notifications.png)

If a user signs up or forgets a password, they will receive an email with a token to reset it. Passwords are stored in SHA1 and are salted with a random 40 character string, so not even I can possibly know the passwords of the users. I do not send any promotion emails (only one to confirm the registration and when forgetting a password) as I believe users should seek your product first; having to repeatedly remember them that your product exists seems to me a failed strategy.

![Password reset email from Geonaut](../../assets/images/geonaut/email-forgot.png)

---

### Search

A user may search for a word present in a post, a word present in the _location_ of a post, or a date. For example, the word _camp_ returns both posts containing _camping_ and those tagged at _Sufi Camp_:

![Search for \"camp\" finding a post titled Short night camping](../../assets/images/geonaut/camp-name.png)

![Search for \"camp\" finding a post tagged at Sufi Camp, Switzerland](../../assets/images/geonaut/camp-place.png)

Additionally, I can search human-readable dates, like "December" or "February 2018":

![Search for \"February 2015\" finding a post from Shikoku, Japan](../../assets/images/geonaut/search-date.png)

---

### Mobile view

![Geonaut post on a phone, with its map and comment box](../../assets/images/geonaut/mobile-view.png)

![Uploading two photos to Geonaut on a phone](../../assets/images/geonaut/mobile-upload.png)

![Geonaut profile page on a phone](../../assets/images/geonaut/mobile-follow.png)
