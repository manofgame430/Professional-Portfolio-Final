export const officeProjects = [
    // Optional boxName maps a project to an exact GLTF mesh name.
    // Projects without it are assigned to available boxes from top to bottom.
    {
        id: "smart-file-organizer",
        title: "Smart File Organizer",
        image: "Images/Project_images/File.png",
        description: "One of my very first Python projects that I did on my own. It's a simple file organizer that you direct into a folder where it then reads the type of every file and creates folders to put them in based on their types.",
        technologies: ["Python"],
        github: "https://github.com/manofgame430/Smart-Organizer"
    },
    {
        id: "website-uptime-monitor",
        title: "Website Uptime Monitor",
        image: "Images/Project_images/Website.png",
        description: "This Python program was made shortly after I had completed the file organizer. Its functionality is very simple. All you have to do is give it the URL of the websites you want to monitor and then run the program. It will then periodically check on those websites in the background and alert you via an alarm sound from your computer if any of the websites are down.",
        technologies: ["Python"],
        github: "https://github.com/manofgame430/Website-monitor"
    },
    {
        id: "sql-expense-tracker",
        title: "SQL Expense Tracker",
        image: "Images/Project_images/Expense.png",
        description: "This was one of my first attempts at making software that could technically be considered professional. I made an Expense tracker with SQL being my database language of choice. It can do all the standard database stuff like inputting dates, descriptions, costs, name, and also viewing your data.",
        technologies: ["Python", "SQL"],
        github: "https://github.com/manofgame430/Finance-tracker"
    },
    {
        id: "limbus-company-fangame",
        title: "Limbus Company Fangame (Python)",
        video: "Videos/Limbus Code Showcase.mp4",
        description: "This is a recreation of the combat system of my favorite video game. The main gimmick of the combat system was clashing, where characters would flip a certain number of coins, based on whatever skill they had equipped. Each time a coin flipped heads, they dealt extra damage at the end of the clash. Whoever had the highest damage at the end of the turn would then deal that damage while the loser did not get to deal any damage. It also features a character select screen, allowing you to choose from ten different characters, each with their own unique stats and skills, with some even having status effects they can inflict. The reason for that brief explanation was so that I could convey how much thought and work had to go into making this project, as it is still my longest running project to date.",
        technologies: ["Python"],
        github: "https://github.com/manofgame430/Limbus-fangame"
    },
    {
        id: "haunted-corp",
        title: "Haunted Corp",
        image: "Images/Project_images/Haunted Corp.png",
        description: "Haunted Corp is a recreation of a sort of Sasslytics software that is in the style of a huanted house ran by actual monsters. This was my very first project that can be considered as it has both a frontend and a backend that generate and store data for it to be displayed.",
        technologies: ["Python", "SQL", "Prisma", "Express", "PostgreSQL", "ChatGPT", "Github Copilot", "Git"],
        github: "https://github.com/manofgame430/D.E.A.D-Inc"
    },
    {
        id: "delvin-in-the-dungeon",
        title: "Delvin in the Dungeon",
        image: "Images/Project_images/Delvin in the Dungeon.jpg",
        description: "My very first Unit Project that I did during my time at Base Camp Coding Academy. It is a Python text-based dungeon crawler with an attack system that takes into account stats and your equipped weapon in order to determine your chance to hit. The game features 5 unique enemies and a boss enemy that can do special moves that increase his stats. The navigation uses a graph data system to determine where the player is and if they have visited the room before. It also includes a saving and loading system that allows you to save your game along with using the pygame module to add music and sound effects to the game.",
        technologies: ["Python", "Pygame module (community version)", "Git"],
        github: "https://github.com/manofgame430/Delvin-in-dungeon"
    }
];
