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