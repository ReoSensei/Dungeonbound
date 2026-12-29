
// ==========================
// DUNGEONBOUND
// FIRST GAME SCREEN
// ==========================

// Get the canvas
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// Each tile is 32 pixels
const TILE_SIZE = 32;

// ==========================
// DUNGEON MAP
// ==========================

// # = Wall
// . = Floor

const dungeonMap = [
    "####################",
    "#..................#",
    "#..................#",
    "#....####..........#",
    "#..................#",
    "#..................#",
    "#..........####....#",
    "#..................#",
    "#..................#",
    "#..####............#",
    "#..................#",
    "#..................#",
    "#..................#",
    "#..................#",
    "####################"
];

// ==========================
// PLAYER
// ==========================

const player = {
    x: 2,
    y: 2
};

// ==========================
// ENEMY
// ==========================

const enemy = {
    x: 12,
    y: 8
};

// ==========================
// DRAW THE MAP
// ==========================

function drawMap() {

    for (let y = 0; y < dungeonMap.length; y++) {

        for (let x = 0; x < dungeonMap[y].length; x++) {

            const tile = dungeonMap[y][x];

            const pixelX = x * TILE_SIZE;
            const pixelY = y * TILE_SIZE;

            if (tile === "#") {

                // Draw wall
                ctx.fillStyle = "#555064";

            } else {

                // Draw floor
                ctx.fillStyle = "#302d3b";

            }

            ctx.fillRect(
                pixelX,
                pixelY,
                TILE_SIZE,
                TILE_SIZE
            );

            // Tile border
            ctx.strokeStyle = "#24212e";
            ctx.strokeRect(
                pixelX,
                pixelY,
                TILE_SIZE,
                TILE_SIZE
            );

            // Wall detail
            if (tile === "#") {

                ctx.fillStyle = "#70677c";

                ctx.fillRect(
                    pixelX + 5,
                    pixelY + 5,
                    22,
                    4
                );

            } else {

                // Small floor details
                ctx.fillStyle = "#393545";

                ctx.fillRect(
                    pixelX + 8,
                    pixelY + 12,
                    3,
                    3
                );

            }
        }
    }
}

// ==========================
// DRAW THE PLAYER
// ==========================

function drawPlayer() {

    const x = player.x * TILE_SIZE;
    const y = player.y * TILE_SIZE;

    // Body
    ctx.fillStyle = "#397bd1";
    ctx.fillRect(x + 7, y + 12, 18, 16);

    // Face
    ctx.fillStyle = "#f2c18d";
    ctx.fillRect(x + 10, y + 5, 12, 11);

    // Helmet
    ctx.fillStyle = "#c5c5d0";
    ctx.fillRect(x + 8, y + 4, 16, 5);

    // Eyes
    ctx.fillStyle = "#29212b";
    ctx.fillRect(x + 12, y + 10, 2, 2);
    ctx.fillRect(x + 19, y + 10, 2, 2);
}

// ==========================
// DRAW THE ENEMY
// ==========================

function drawEnemy() {

    const x = enemy.x * TILE_SIZE;
    const y = enemy.y * TILE_SIZE;

    // Slime body
    ctx.fillStyle = "#45c96b";

    ctx.fillRect(x + 5, y + 14, 22, 14);
    ctx.fillRect(x + 9, y + 9, 14, 5);

    // Eyes
    ctx.fillStyle = "#ffffff";

    ctx.fillRect(x + 10, y + 17, 4, 4);
    ctx.fillRect(x + 20, y + 17, 4, 4);

    // Mouth
    ctx.fillStyle = "#174b2b";
    ctx.fillRect(x + 15, y + 24, 5, 2);
}

// ==========================
// DRAW EVERYTHING
// ==========================

function drawGame() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawMap();
    drawEnemy();
    drawPlayer();
}

// ==========================
// BUTTON MESSAGES
// ==========================

document.getElementById("attack").onclick = function() {

    document.getElementById("message").textContent =
        "You are not close enough to attack yet!";

};

document.getElementById("inventory").onclick = function() {

    document.getElementById("message").textContent =
        "Your inventory is currently empty.";

};

document.getElementById("upgrade").onclick = function() {

    document.getElementById("message").textContent =
        "You need gold to upgrade your equipment.";

};

// ==========================
// START THE GAME
// ==========================

drawGame();
