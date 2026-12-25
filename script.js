// Class for Windows
class Window{
  // Buttons + Screen
  openButton;
  closeButton;
  screen;
  minimizeButton;
  taskbarButton;
  isMinimized;
  constructor (windowName){
    this.openButton = document.getElementById(windowName + "-icon");
    this.closeButton = document.getElementById(windowName + "-close");
    this.screen = document.getElementById(windowName);
    this.minimizeButton = document.getElementById(windowName + "minimize-close");
    this.taskbarButton = document.getElementById(windowName + "-taskbar-icon");
    this.isMinimized = false;
  }

  getScreen(){
    return this.screen;
  }
  getCloseButton(){
    return this.closeButton;
  }
  getOpenButton(){
    return this.openButton;
  }
  getMinimizeButton(){
    return this.minimizeButton;
  }
  getTaskbarButton(){
    return this.taskbarButton;
  }
}

class ProjectSection{
  // Each field is an array containing the button and the actual section.
  completed;
  inProgress;
  incomplete;
  constructor(type){
    this.completed = [document.getElementById(type + "-complete"), document.getElementById(type + "-complete-section")];
    this.inProgress = [document.getElementById(type + "-inprogress"), document.getElementById(type + "-inprogress-section")];
    this.incomplete = [document.getElementById(type + "-incomplete"), document.getElementById(type + "-incomplete-section")];
  }

  getCompletedButton(){
    return this.completed[0];
  }
  getCompletedSection(){
    return this.completed[1];
  }
  getInProgressButton(){
    return this.inProgress[0];
  }
  getInProgressSection(){
    return this.inProgress[1];
  }
  getIncompletedButton(){
    return this.incomplete[0];
  }
  getIncompletedSection(){
    return this.incomplete[1];
  }
}

class Project {
  type;
  projectTitle;
  projectImage;
  description;
  githubRepo;
  demoLink;
  progressionStatus;

  constructor(imageLink, type, title, github, demo, status, description){
    this.type = type;
    this.projectImage = imageLink;
    this.projectTitle = title;
    this.githubRepo = github;
    this.demoLink = demo;
    this.progressionStatus = status;
    this.description = description;
  }

}

// General/Other
const background = document.getElementById("background-image");

// Currently selected theme
var themeNumber = 1; // Default

const defaultTheme = document.getElementById("default-theme");
const midnightPinkTheme = document.getElementById("theme-1");

const themes = [defaultTheme, midnightPinkTheme];

// Windows
const welcomeWindow = new Window("welcome");
const projectsWindow = new Window("projects");
const interestsWindow = new Window("interests");
const socialsWindow = new Window("socials");
const settingsWindow = new Window("settings");

// Array for All Windows
const windows = [welcomeWindow, projectsWindow, settingsWindow, interestsWindow, socialsWindow];

// Project Window Sections
const hardwareSection = new ProjectSection("hardware");
const softwareSection = new ProjectSection("software");
const gamesSection = new ProjectSection("games");

// Projects 

// Hardware
let blinker1 = new Project(
  "https://github.com/savagerunderscorelex/blink-blink-blink/raw/main/built_pcb.jpeg",
  "hardware",
  "Heart LED Chaser",
  "https://github.com/savagerunderscorelex/blink-blink-blink",
  "",
  "complete",
  "This was the first hardware project I completed through Hack Club. It is a LED chaser with a custom PCB. I've completed both the PCB design and the soldering!"
);

let macropad1 = new Project(
  "https://github.com/savagerunderscorelex/loveBoard/raw/main/images/full-assembly.png",
  "hardware",
  "LoveBoard",
  "https://github.com/savagerunderscorelex/loveBoard",
  "",
  "inprogress",
  "The LoveBoard is a 4-key macro pad with an OLED display. I plan to have the keys set to do 4 shortcuts: copy, paste, select all, and delete."
);

let pcbBusinessCard1 = new Project (
  "https://github.com/savagerunderscorelex/pcb-business-card/raw/main/images/pcb-final-front-journal-4.png",
  "hardware",
  "PCB Business Card",
  "https://github.com/savagerunderscorelex/pcb-business-card",
  "",
  "inprogress",
  "This is a PCB business card with an NFC Reader tag embedded. I plan to program it to lead to <strong>this</strong> personal website (once it's completed, of course)!"
);

// Software 
let portfolio1 = new Project(
  "https://github.com/savagerunderscorelex/personal-portfolio/raw/main/demo-image.png",
  "software",
  "Personal Portfolio (v.1)",
  "https://github.com/savagerunderscorelex/personal-portfolio",
  "https://savagerunderscorelex.github.io/personal-portfolio/",
  "complete",
  "This was the first personal portfolio website I've published! This is the precursor to this website!"
);

let madlibs = new Project(
  "https://github.com/savagerunderscorelex/madlibsgonemad/raw/main/demo-image.png",
  "software",
  "Mad Libs Gone Mad",
  "https://github.com/savagerunderscorelex/madlibsgonemad",
  "https://savagerunderscorelex.github.io/madlibsgonemad/",
  "complete",
  "This is a website with 3 mad libs that users can play around with! Enter the words prompted by each form and see your mad lib appear!"
);

let musicislife = new Project(
  "https://github.com/savagerunderscorelex/musicislife/raw/main/demo-image.png",
  "software",
  "Music is Life",
  "https://github.com/savagerunderscorelex/musicislife",
  "https://savagerunderscorelex.github.io/musicislife/",
  "complete",
  "Music is Life is a website showing some of the musicians I like and their music!"
);

let lordsstaff = new Project(
  "https://github.com/savagerunderscorelex/the-lords-staff/raw/main/demo-image.png",
  "software",
  "The Lord's Staff",
  "https://github.com/savagerunderscorelex/the-lords-staff",
  "https://github.com/savagerunderscorelex/the-lords-staff/releases/tag/Executable",
  "complete",
  "The Lord's Staff is a command line Python game. This was my first ever programming project, so a lot of my foundational skills came from this project."
);

// Games
let dragondashin = new Project(
  "https://github.com/savagerunderscorelex/flappy-game/raw/main/demo-image.png",
  "games",
  "Dragon Dashin'",
  "https://github.com/savagerunderscorelex/flappy-game",
  "https://alexistreamoon.itch.io/dragon-dashin",
  "complete",
  "Dragon Dashin' is a Flappy Bird inspired game where you play as a dragon avoiding stalactites and stalagmites in a cave. Created with Godot."
);

let jumpmittens = new Project(
  "https://github.com/savagerunderscorelex/meowmeow/raw/main/demo-image.png",
  "games",
  "Jump, Mittens! Jump!",
  "https://github.com/savagerunderscorelex/meowmeow",
  "https://alexistreamoon.itch.io/jump-mittens-jump",
  "complete",
  "Jump Mittens, Jump! is a 2D platformer where you play as a cute cat named Mittens who has to jump over the gaps between platforms to get to the next. Created with Godot."
);

let pixels = new Project(
  "https://github.com/savagerunderscorelex/pixels-game/raw/main/demo-image.png",
  "games",
  "Pixels: The Game",
  "https://github.com/savagerunderscorelex/pixels-game",
  "https://alexistreamoon.itch.io/pixels-the-game",
  "complete",
  "This game was created as a way to orignally make a video to accompany my school's 2025 winter band concert, however I developed it into a game to follow the music! Created with Godot."
);

let weenie = new Project(
  "https://github.com/savagerunderscorelex/Stop-Being-A-Weenie/raw/main/demo-image.png",
  "games",
  "Stop Being a Weenie!",
  "https://github.com/savagerunderscorelex/Stop-Being-A-Weenie",
  "https://alexistreamoon.itch.io/stop-being-a-weenie",
  "complete",
  "Stop Being a Weenie is a game where you play as a wiener dog finding hotdogs throughout various levels. Created with Godot."
);

let creepychats = new Project(
  "https://github.com/savagerunderscorelex/illusory-game/raw/main/demo-image.png",
  "games",
  "Creepy Chats",
  "https://github.com/savagerunderscorelex/illusory-game",
  "https://alexistreamoon.itch.io/creepy-chats",
  "complete",
  ">Creepy Chats is a visual novel game that I submitted to the Illusory GirlsGotGame Jam. Created with Ren'Py."
);

// Projects Array
const projects = [
  blinker1, 
  portfolio1,
  macropad1,
  pcbBusinessCard1,
  madlibs,
  musicislife,
  lordsstaff,
  dragondashin,
  jumpmittens,
  pixels, 
  weenie,
  creepychats
];

// Code for Functions applied for every project information object
projects.forEach((project) => {
  if (project.type == "hardware"){
    createProjectCard(project, hardwareSection, false);
    console.log("create hardware");
  } else if (project.type == "software") {
    createProjectCard(project, softwareSection, true);
    console.log("create software");
  } else {
    createProjectCard(project, gamesSection, true);
  }
})


// Array for Project Sections
const projectSections = [hardwareSection, softwareSection, gamesSection];

// Taskbar Area Variables
var order = 2;
var timeAndDateSection = document.getElementById("time-and-date");
var taskbar = document.getElementById("taskbar");

// Z-index variable
var zIndex = 2;

// Updates Time Section
setInterval(function(){
  var currentTime = new Date();
  var timeSection = document.getElementById("time");
  var dateSection = document.getElementById("date")

  timeSection.innerText = currentTime.toLocaleTimeString();
  dateSection.innerText = currentTime.toLocaleDateString();
  
}, 1000);

// Code for Functions applied for every window
windows.forEach((window) => {
  dragElement(window.getScreen());
  window.getCloseButton().addEventListener("click", () => {
    closeWindow(window.getScreen());
  });
  window.getOpenButton().addEventListener("click", () => {
    openWindow(window);
  });
  expandScreen(window.getScreen());
  window.getMinimizeButton().addEventListener("click", () => {
    changeTaskbarIcon(window);
  });
  window.getTaskbarButton().addEventListener("click", () => {
    reopenWindow(window);
  });
  dragElementMobile(window.getScreen());
});

// Code for Functions applied for every project section
projectSections.forEach((section) => {
  section.getCompletedButton().addEventListener("click", () => {
    selectSelection(section.getCompletedSection(), section.getCompletedButton())
  });
  section.getInProgressButton().addEventListener("click", () => {
    selectSelection(section.getInProgressSection(), section.getInProgressButton());
  });
  section.getIncompletedButton().addEventListener("click", () => {
    selectSelection(section.getIncompletedSection(), section.getIncompletedButton())
  });
});

// Code for Functions applied for each theme
themes.forEach((theme) => {
  theme.addEventListener("click", () => {
    changeTheme(theme);
  });
});


// Variables for currently selected tab for each project type section
// Hardware Variables
var currentlySelectedHardware = hardwareSection.getCompletedButton();
var currentlyOpenSection = hardwareSection.getCompletedSection();

// Software Variables
var currentlySelectedSoftware = softwareSection.getCompletedButton();
var currOpenSoftware = softwareSection.getCompletedSection();

// Game Variables
var currentlySelectedGames = gamesSection.getCompletedButton();
var currOpenGames = gamesSection.getCompletedSection();


// Function to change style and section shown when function is called
function selectSelection(element, button){
  // If/else statement checks what section the element is
  if (element.id.includes("hardware")){
    // Removes currently selected class from previously selected button
    // Changes variable to recently tapped and adds class to the button argument
    currentlySelectedHardware.classList.remove("currently-selected");
    currentlySelectedHardware = button;
    currentlySelectedHardware.classList.add("currently-selected");

    // Makes the Section disappear, makes current section variable element argument,
    // Changes display to block
    currentlyOpenSection.style.display = "none";
    currentlyOpenSection = element;
    currentlyOpenSection.style.display = "flex";

  } else if (element.id.includes("software")){
    currentlySelectedSoftware.classList.remove("currently-selected");
    currentlySelectedSoftware = button;
    currentlySelectedSoftware.classList.add("currently-selected");

    currOpenSoftware.style.display = "none";
    currOpenSoftware = element;
    currOpenSoftware.style.display = "flex";

  } else if (element.id.includes("games")){
    currentlySelectedGames.classList.remove("currently-selected");
    currentlySelectedGames = button;
    currentlySelectedGames.classList.add("currently-selected");

    currOpenGames.style.display = "none";
    currOpenGames = element;
    currOpenGames.style.display = "flex";
  }
  
}

// Expanded Screen function
function expandScreen(element){
  var isExpanded = false;
  if (document.getElementById(element.id + "full-split")){
    var button = document.getElementById(element.id + "full-split");
    button.onclick = enlargeScreen;
  }

  function enlargeScreen(){
    // This function will not work if the class attributes are not labeled !important
    // Since window styling is based on id which has more precedence
    isExpanded = !isExpanded;
    var parent = element;
    if (isExpanded){  
      parent.classList.add("expanded");
      button.firstElementChild.src = "./assets/window-stack.svg";
    } else {
      parent.classList.remove("expanded");
      button.firstElementChild.src = "./assets/window-fullscreen.svg";
    }
    
  }
}

// Function for taskbar icons 
function changeTaskbarIcon(window){
  window.getScreen().style.display = "none";
  window.isMinimized = !window.isMinimized;
  var taskbarIcon = window.getTaskbarButton();

  if (window.isMinimized){
    taskbarIcon.classList.add("minimized");
    taskbarIcon.classList.remove("opened-icons");
  } else {
    taskbarIcon.classList.remove("minimized");
    taskbarIcon.classList.add("opened-icons");    
  }
}

// Close Window Function
function closeWindow(element){
  element.style.display = "none";
  var taskbarI = document.getElementById(element.id + "-taskbar-icon");
  order = -1;
  taskbarI.style.display = "none";
  taskbarI.classList.remove("opened-icons");
  taskbarI.style.order = order;
}
// Open Window Function
function openWindow(element) {
  zIndex += 1;
  order += 1;
  // changes style of screen & taskbar button
  element.getScreen().style.display = "flex";
  element.getScreen().style.flexDirection = "column";
  element.getScreen().style.zIndex = zIndex;
  element.getTaskbarButton().style.order = order;
  taskbar.style.zIndex = zIndex;

  element.isMinimized = false;
  if(element.isMinimized == false){
    var taskbarIcon = element.getTaskbarButton();
    taskbarIcon.style.display = "block";
    taskbarIcon.classList.add("opened-icons"); 
  }
}

// Function to reopen windows from the taskbar
function reopenWindow(element){
  element.isMinimized = !element.isMinimized;
  if (element.isMinimized == false){
    element.getScreen().style.display = "flex";
    element.getScreen().style.flexDirection = "column";
    var taskbarIcon = element.getTaskbarButton();
    taskbarIcon.classList.remove("minimized");
    taskbarIcon.classList.add("opened-icons"); 
  }
}

// Function to change theme of website
function changeTheme(button){
  // Changes website theme based on settings button
  switch(button.id){
    case "default-theme":
      background.src = "backgrounds/background.jpg";
      document.getElementById("taskbar").classList.remove("midnight");
      break;
    case "theme-1":
      background.src = "backgrounds/theme1.jpg";
      document.getElementById("taskbar").classList.add("midnight");
  }
}

// Function to create the elements for project cards
function createProjectCard(project, section, hasDemo){
  // Creates elements for cards
  var div = document.createElement("div");
  var title = document.createElement("p");
  var image = document.createElement("img");
  var description = document.createElement("p");
  var gitContainer = document.createElement("p");
  var gitLink = document.createElement("a");

  // Adds the text & link settings for elements
  title.innerHTML = project.projectTitle;
  image.src = project.projectImage;
  description.innerHTML = project.description;
  gitLink.href = project.githubRepo;
  gitLink.target = "_blank";
  gitContainer.innerHTML = "Github Repo: ";

  // For project cards that include demos
  if (hasDemo){
    // Creating demo link elements
    var demoContainer = document.createElement("p");
    var demoLink = document.createElement("a");

    // Adjusting anchor element values
    demoLink.href = project.demoLink;
    demoLink.target = "_blank";

    // Adjusting the demo container HTML content based on type of project
    if (project.type == "games"){
      demoContainer.innerHTML = "To Play: ";
    } else if (project.type == "software"){
      demoContainer.innerHTML = "Demo Link: ";
    }
    // Creating a card with a demo
    constructCardStructureDemo(div, title, image, description, gitContainer, gitLink, project.type, project.status, demoLink, demoContainer);

  } else {
      // Creating a card (no demo)
      constructCardStructure(div, title, image, description, gitContainer, gitLink, project.type, project.status);
  }

  // Determining what section to place project card based on progression status
  switch (project.progressionStatus){
    case "complete":
      section.getCompletedSection().appendChild(div);
      break;
    case "inprogress":
      section.getInProgressSection().appendChild(div);
      break;
    case "incomplete":
      section.getIncompletedSection().appendChild(div);
  }
}

// Creates the project card structure & adds classes for cards
function constructCardStructure(div, title, image, description, gitContainer, gitLink, type, progression){
  // CSS classes
  div.classList.add("project-cards");
  div.classList.add(progression + "-" + type);

  title.classList.add("project-card-titles");

  image.classList.add("project-images");

  description.classList.add("project-descriptions");

  gitContainer.classList.add("github-links");
  gitLink.classList.add("true-links");

  // Appends card elements to div container representing a project card
  div.appendChild(title);
  div.appendChild(image);
  div.appendChild(description);
  div.appendChild(gitContainer);
  gitContainer.appendChild(gitLink);
  gitLink.innerHTML = title.innerHTML;
}

// Creates the project card structure & adds classes for cards with demo links
function constructCardStructureDemo(div, title, image, description, gitContainer, gitLink, type, progression, demoLink, demoContainer){
  // CSS classes
  div.classList.add("project-cards");
  div.classList.add(progression + "-" + type);

  title.classList.add("project-card-titles");

  image.classList.add("project-images");

  description.classList.add("project-descriptions");

  gitContainer.classList.add("github-links");
  gitLink.classList.add("true-links");

  demoContainer.classList.add("demo-links");
  demoLink.classList.add("true-links");
  
  // Appends card elements to div container representing a project card
  div.appendChild(title);
  div.appendChild(image);
  div.appendChild(description);
  div.appendChild(gitContainer);
  gitContainer.appendChild(gitLink);
  gitLink.innerHTML = title.innerHTML;
  div.appendChild(demoContainer);
  demoContainer.appendChild(demoLink);

  // Changes the demo link's text based on the type of the project
  if (type == "games"){
    demoLink.innerHTML = "Play Here!";
  } else if (type == "software"){
    demoLink.innerHTML = "Check it out!";
  }
  
}

// Step 1: Define a function called `dragElement` that makes an HTML element draggable.
function dragElement(element) {
  // Step 2: Set up variables to keep track of the element's position.
  var initialX = 0;
  var initialY = 0;
  var currentX = 0;
  var currentY = 0;

  // Step 3: Check if there is a special header element associated with the draggable element.
  if (document.getElementById(element.id + "header")) {
    // Step 4: If present, assign the `dragMouseDown` function to the header's `onmousedown` event.
    // This allows you to drag the window around by its header.
    document.getElementById(element.id + "header").onmousedown = startDragging;
  } else {
    // Step 5: If not present, assign the function directly to the draggable element's `onmousedown` event.
    // This allows you to drag the window by holding down anywhere on the window.
    element.onmousedown = startDragging;
  }

  // Step 6: Define the `startDragging` function to capture the initial mouse position and set up event listeners.
  function startDragging(e) {
    e = e || window.event;
    e.preventDefault();
    // Step 7: Get the mouse cursor position at startup.
    initialX = e.clientX;
    initialY = e.clientY;
    // Step 8: Set up event listeners for mouse movement (`elementDrag`) and mouse button release (`closeDragElement`).
    document.onmouseup = stopDragging;
    document.onmousemove = dragElement;
  }

  // Step 9: Define the `elementDrag` function to calculate the new position of the element based on mouse movement.
  function dragElement(e) {
    
    // Step 10: Calculate the new cursor position.
    currentX = initialX - e.clientX;
    currentY = initialY - e.clientY;
    initialX = e.clientX;
    initialY = e.clientY;
    // Step 11: Update the element's new position by modifying its `top` and `left` CSS properties.
    element.style.top = (element.offsetTop - currentY) + "px";
    element.style.left = (element.offsetLeft - currentX) + "px";
  }

  // Step 12: Define the `stopDragging` function to stop tracking mouse movement by removing the event listeners.
  function stopDragging() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}

// Mobile Dragging
function dragElementMobile(element){
  var header = document.getElementById(element.id + "header");
  var startX = 0;
  var startY = 0;
  var endX = 0;
  var endY = 0;
  
  header.addEventListener("touchstart", touchStart, {passive: true});
  
  function touchStart(e){
    var touch = e.touches[0];
    startX = touch.clientX;
    startY = touch.clientY;

    document.addEventListener("touchmove", touchMove);
    document.addEventListener("touchend", touchEnd);
  }

  function touchMove(e){
    var touch = e.touches[0];
    endX = startX - touch.clientX;
    endY = startY - touch.clientY;

    startX = touch.clientX;
    startY = touch.clientY;

    element.style.top = (element.offsetTop - endY) + "px";
    element.style.left = (element.offsetLeft - endX) + "px";
  }
  function touchEnd(e){
    document.removeEventListener("touchmove", touchMove);
  }
  
  
}


