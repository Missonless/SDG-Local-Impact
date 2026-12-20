# AI Log

## How I used AI
I mainly use Claude and ChatGpt to complete this assignment. I used it to generate a framework and take in the reference of how a website like this should be built.

## The 5 most important prompts
1. Planning the website framework and structure
 Prompt:
I am building a one-page SDG Local Impact website for my Web Technology assignment. Before writing code, help me plan the complete website framework. It must use only HTML5, CSS3 and vanilla JavaScript. Propose the page sections, semantic HTML structure, navigation, content hierarchy and the purpose of each section. Also suggest a sensible project folder structure. The site should help local users understand the selected community issue and explore the collected records. explain the reasoning behind each line of program.
 How I used the answer:
I used this plan as the starting point for the page instead of beginning with random components or styling. 

2. Designing a responsive layout with semantic HTML and CSS
 Prompt:
Help me design the HTML and CSS structure for a clean, accessible, mobile-first one-page information website. Use semantic elements such as header, nav, main, section, article and footer. Use CSS Grid for the record cards and Flexbox where it makes sense, such as the navigation or control area. Use CSS custom properties for colours and spacing, and at least two media queries so the layout works at 360px and 1280px. Explain why each layout choice is appropriate. Do not use Bootstrap, Tailwind or any other CSS framework as they are not taught to us.
 How I used the Answer:
I mainly used this prompt to layout my website.

3. Making different features work together
 Prompt:
Help me build search, filter, sort etc. features and make them work together with the HTML and CSS. Explain each line of code to me.
 How I used the Answer:
I used it to study about how different functions work together.

4. Setting up Git and live web-link.
 prompt:
As per the requirements, list me all the necessary steps I need to complete in order to setup and complete the project.
 How I used the Answer:
I used this as a checklist to setup git and other necessary things.

5. Confirming whether the Data is fake
 prompt:
Check whether the data I have collected until now are up-to-date and correct.
 How I used the Answer:
I used this to confirm whether the collected data are real or not.




## Where the AI was wrong or unhelpful
The Ai was wrong about some data checks. I re-checked myself and had to change some data myself.

I identified this problem when I visted the websites of each Colleges

## One feature I wrote or changed myself
One features I wrote or changed myself is: Search matching affiliation
in the original website, there was only option to search by name, program, or area. I added a affiliation search option by using :

const matchesSearch = (place, text) => {
  const { name, area, affiliation, programs } = place;
  const haystack = `${name} ${area} ${affiliation} ${programs.join(" ")}`.toLowerCase();
  return haystack.includes(text);
};


## Honest note
The site was mostly built with the help of AI since I started the project late. I would like to apologize. However, I corrected some errors and used my own research to complete the project. The college data mainly comes from web-listing but called and asked few colleges near me- Including Mangal campus, Sahid Samrak College. I have made changes according to that.
