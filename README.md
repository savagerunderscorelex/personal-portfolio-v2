# estherOS (Personal Portfolio V2)

## About

This website is an upgraded version of my first personal portfolio project. The website had an OS-like structure, including draggable windows, taskbar, and apps. Plus, it's pink themed!

![Image of default screen](website-image.png)

## Website

This website is linked to a custom domain: [trulyesther.tech](https://trulyesther.tech). Check it out!

## Journey

I started this project following the WebOS code for a Stardance Jam. I wanted to revamp my personal website because my original one was obviously not the best, and I designed a business card that I wanted to link to my personal website.

Using what I learned from my Java class and my projects following my first personal portfolio, I coded this personal website with a lot of better coding practices. For example, instead of individually creating JavaScript variables for each component for each window, I used classes and loops to create a new window easier, and to apply all necessary functions for window components faster. It also allowed me to remove a window from my JavaScript code way easier (just 3 lines had to be changed instead of over 30).

Although I used other people's code to start the project, I solved many of the problems I wanted to solve with my own code. I coded a way to minimize and maximize windows (just like with actual computers!), change project sections in the project window, and to also change taskbar icons depending on whether a window is minimized, opened, or closed.

Many of my struggles came from CSS formatting. For example, new content added to windows would not respond to padding or margin changes, which was caused by what I set the widths of elements. The widths I set many elements also affected how they looked like when I would try to center them. Many of my issues with this project came from tiny issues like this.

I had a big issue with implementing dragging on mobile devices. Even just switching the events listeners for touch events did not work, so I had to search very hard for code that would apply to my situation. Eventually I got it!

Similarly (again, with the CSS), I had an issue with changing the styles of elements based on the setting selected in the settings window. I ended up just simply changing the background of the taskbar instead.

## Assets, Code, Resources

With most of my projects, I like to have an area in the repo to show where I sourced the code, learned methods tricks that led to code I personally wrote, or materials for my projects, both for future reference and to credit the assets I used.

### CSS

- repeat function: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/repeat)
- scrollbar styling: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scrollbars_styling)
- transparent styling: [Stack Overflow](https://stackoverflow.com/questions/22672368/how-to-make-a-transparent-html-button)
- overflow: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow)
- css grid: [CSS-Tricks](https://css-tricks.com/complete-guide-css-grid-layout/)
- media queries: [W3Schools](https://www.w3schools.com/css/css_rwd_mediaqueries.asp)
- horizontal scrolling: [GeeksforGeeks](https://www.geeksforgeeks.org/css/make-a-div-horizontally-scrollable-using-css/)
- important keyword: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/important)
- resizable elements: [Atomic Object](https://spin.atomicobject.com/creating-a-resizable-html-element/)
- using custom fonts: [Stack Overflow](https://stackoverflow.com/questions/12144000/using-custom-fonts-using-css)
- position: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position)
- fixed footer: [W3Schools](https://www.w3schools.com/howto/howto_css_fixed_footer.asp)
- changing svg colors: [Stack Overflow](https://stackoverflow.com/questions/22252472/how-can-i-change-the-color-of-an-svg-element)
- text strokes: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/-webkit-text-stroke)
- custom radio buttons: [CSS-Tricks](https://css-tricks.com/zero-trickery-custom-radios-and-checkboxes/)
- css calc function: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/calc)
- themes [FreeCodeCamp](https://www.freecodecamp.org/news/how-to-easily-create-themes-with-css-variables-2d0f4cfa5b9a/)
- loading animation [C# Corner](AY6E961IU5la9qVvp2w8JlyFfcPQANw5Tv1cXc3l_L8wIacySVyqJdcu)

### JavaScript

- date to string: [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleDateString)
- time to string: [W3Schools](https://www.w3schools.com/jsref/jsref_tolocaletimestring.asp)

### HTML

- svg: [W3Schools](https://www.w3schools.com/graphics/svg_intro.asp)
- input elements: [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input)

### General / Tools

- Icon Creator: [Icon Kitchen](icon.kitchen)
- WebOS Jam Code (Basis for entire project): [Jams.Hackclub.com](https://jams.hackclub.com/batch/webOS)
- Filter Settings Based on Color: [Codepen.io: Barrett Sonntag](https://codepen.io/sosuke/pen/Pjoqqp)
- Hexadecimal to RGB: [Color Hexa](https://www.colorhexa.com/)
- Tinting Svgs: [Change Photos](https://www.change.photos/tools/tint)

### Assets

- fullscreen icon: [Bootstrap](https://icons.getbootstrap.com/icons/window-fullscreen/)
- minimized icon: [Bootstrap](https://icons.getbootstrap.com/icons/window-stack/)
- body font: [DaFont](https://www.dafont.com/chillin-on-sunday.font?psize=s)
