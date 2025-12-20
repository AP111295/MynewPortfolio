"use strict";

const canvas = {
    element: document.getElementById("canvas"),
    width: 0,
    height: 0,

    initialize() {
        this.resize();
        window.addEventListener("resize", () => this.resize());
    },

    resize() {
        this.width = this.element.clientWidth;
        this.height = this.element.clientHeight;
    }
};

const colors = ["blue", "red", "green"];

// Correct click position relative to canvas
canvas.element.addEventListener("click", function (e) {
    const rect = canvas.element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const color = colors[Math.floor(Math.random() * colors.length)];
    Ball.create(color, 4, 3).draw(x, y);
});

const Ball = {
    create(color, dx, dy) {
        const ball = Object.create(this);

        ball.dx = dx;
        ball.dy = dy;
        ball.size = Math.max(20, canvas.width * 0.05); // responsive size
        ball.element = document.createElement("div");

        ball.element.className = "ball";
        ball.element.style.backgroundColor = color;
        ball.element.style.width = ball.size + "px";
        ball.element.style.height = ball.size + "px";

        canvas.element.appendChild(ball.element);
        return ball;
    },

    moveTo(x, y) {
        this.x = x;
        this.y = y;
        this.element.style.left = x + "px";
        this.element.style.top = y + "px";
    },

    update() {
        if (this.x <= 0 || this.x >= canvas.width - this.size) {
            this.dx *= -1;
        }
        if (this.y <= 0 || this.y >= canvas.height - this.size) {
            this.dy *= -1;
        }

        this.moveTo(this.x + this.dx, this.y + this.dy);
        requestAnimationFrame(() => this.update());
    },

    draw(x, y) {
        this.moveTo(x, y);
        this.update();
    }
};

canvas.initialize();

// Initial balls
Ball.create("blue", 4, 3).draw(50, 50);
Ball.create("red", 3, 5).draw(150, 200);
Ball.create("green", 2, 2).draw(300, 300);