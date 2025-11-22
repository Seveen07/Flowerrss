const canvas = document.getElementById('flowerCanvas');
const ctx = canvas.getContext('2d');
const clearBtn = document.querySelector('.clear-btn');

// Set canvas size to window size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Flower data storage
const flowers = [];

// Touch tracking
let touchStartTime = 0;
let touchStartPos = { x: 0, y: 0 };

// Flower class
class Flower {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.flowerType = Math.floor(Math.random() * 5); // 5 different flower types
        this.rotation = Math.random() * Math.PI * 2;
        this.petalColor = this.getRandomFlowerColor();
        this.stemCurve = Math.random() * 0.4 - 0.2;
    }

    getRandomFlowerColor() {
        const colors = [
            '#E84B5E', // Deep Red
            '#E8547E', // Rose Pink
            '#F8A0C4', // Soft Pink
            '#D94FA3', // Magenta
            '#B77EBF', // Purple
            '#F4C430', // Golden Yellow
            '#FF8C42', // Vibrant Orange
            '#E85A4F', // Coral Red
            '#EB6460', // Warm Red
            '#C41E3A', // Deep Crimson
            '#EC8FA3', // Dusty Rose
            '#F9C25C', // Warm Gold
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    drawStem(ctx) {
        const stemStartX = this.x;
        const stemStartY = this.y;
        const stemEndY = this.y + 100 * this.size;

        // Draw stem with curve
        ctx.strokeStyle = '#2d5a2d';
        ctx.lineWidth = 2.5 * this.size;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(stemStartX, stemStartY);
        ctx.quadraticCurveTo(
            stemStartX + 20 * this.size * this.stemCurve,
            (stemStartY + stemEndY) / 2,
            stemStartX,
            stemEndY
        );
        ctx.stroke();

        // Draw leaves
        this.drawLeaf(ctx, stemStartX - 12 * this.size, stemStartY + 25 * this.size, -0.4);
        this.drawLeaf(ctx, stemStartX + 10 * this.size, stemStartY + 55 * this.size, 0.35);
        if (this.size > 0.8) {
            this.drawLeaf(ctx, stemStartX - 8 * this.size, stemStartY + 75 * this.size, -0.2);
        }
    }

    drawLeaf(ctx, x, y, angle) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        ctx.fillStyle = '#2d8f2d';
        ctx.beginPath();
        ctx.ellipse(0, 0, 7 * this.size, 14 * this.size, 0, 0, Math.PI * 2);
        ctx.fill();

        // Leaf vein
        ctx.strokeStyle = '#1a5a1a';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, -11 * this.size);
        ctx.lineTo(0, 11 * this.size);
        ctx.stroke();

        ctx.restore();
    }

    draw(ctx) {
        this.drawStem(ctx);

        switch (this.flowerType) {
            case 0:
                this.drawRose(ctx);
                break;
            case 1:
                this.drawSunflower(ctx);
                break;
            case 2:
                this.drawDaisy(ctx);
                break;
            case 3:
                this.drawTulip(ctx);
                break;
            case 4:
                this.drawPeony(ctx);
                break;
        }
    }

    // Sunflower - large yellow petals radiating outward
    drawSunflower(ctx) {
        const petalCount = 14;
        const petalLength = 18 * this.size;

        // Draw petals
        for (let i = 0; i < petalCount; i++) {
            const angle = (i / petalCount) * Math.PI * 2;

            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(angle);

            // Petal shape - rounded teardrop
            ctx.fillStyle = '#FFD700';
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.ellipse(0, -petalLength * 0.7, 6 * this.size, petalLength, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.restore();
        }

        // Large yellow center
        ctx.fillStyle = '#FFA500';
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 10 * this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Static brown dots on center for texture
        ctx.fillStyle = '#8B4513';
        const dotPositions = [
            { x: 0, y: -3 }, { x: 3, y: 0 }, { x: 0, y: 3 }, { x: -3, y: 0 },
            { x: 2, y: -2 }, { x: 2, y: 2 }, { x: -2, y: 2 }, { x: -2, y: -2 },
            { x: 1, y: -4 }, { x: 4, y: 1 }, { x: -1, y: 4 }, { x: -4, y: -1 }
        ];
        dotPositions.forEach(pos => {
            ctx.beginPath();
            ctx.arc(this.x + pos.x * 2 * this.size, this.y + pos.y * 2 * this.size, 1.5, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    // Tulip - cupped petals pointing up
    drawTulip(ctx) {
        const petalCount = 6;
        const petalHeight = 16 * this.size;

        for (let i = 0; i < petalCount; i++) {
            const angle = (i / petalCount) * Math.PI * 2;
            const offsetX = Math.cos(angle) * 4 * this.size;
            const offsetY = Math.sin(angle) * 4 * this.size;

            ctx.save();
            ctx.translate(this.x + offsetX, this.y + offsetY);
            ctx.rotate(angle);

            // Tulip petal shape - more cupped
            ctx.fillStyle = this.petalColor;
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-4 * this.size, -petalHeight * 0.8);
            ctx.quadraticCurveTo(-5 * this.size, 0, -3 * this.size, petalHeight * 0.3);
            ctx.lineTo(3 * this.size, petalHeight * 0.3);
            ctx.quadraticCurveTo(5 * this.size, 0, 4 * this.size, -petalHeight * 0.8);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.restore();
        }

        // Center
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3 * this.size, 0, Math.PI * 2);
        ctx.fill();
    }

    // Rose - spiral layered petals
    drawRose(ctx) {
        const layers = 4;

        for (let layer = layers; layer > 0; layer--) {
            const layerSize = layer / layers;
            const petalCount = 5 + layer * 2;
            const baseRadius = 8 * this.size * layerSize;

            for (let i = 0; i < petalCount; i++) {
                const angle = (i / petalCount) * Math.PI * 2 + (layer * 0.4);
                const x = this.x + Math.cos(angle) * baseRadius;
                const y = this.y + Math.sin(angle) * baseRadius;

                ctx.save();
                ctx.translate(x, y);
                ctx.rotate(angle + Math.PI / 2);

                ctx.fillStyle = this.petalColor;
                ctx.strokeStyle = '#333';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.ellipse(0, -4 * this.size * layerSize, 4 * this.size * layerSize, 8 * this.size * layerSize, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                ctx.restore();
            }
        }

        // Center
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3 * this.size, 0, Math.PI * 2);
        ctx.fill();
    }

    // Daisy - simple rounded petals
    drawDaisy(ctx) {
        const petalCount = 6;
        const petalLength = 16 * this.size;

        for (let i = 0; i < petalCount; i++) {
            const angle = (i / petalCount) * Math.PI * 2;

            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(angle);

            // Petal shape - rounded teardrop
            ctx.fillStyle = this.petalColor;
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.ellipse(0, -petalLength * 0.6, 6 * this.size, petalLength, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.restore();
        }

        // Yellow center
        ctx.fillStyle = '#FFD700';
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 6 * this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }

    adjustColorForLayer(color, layer, maxLayers) {
        return color;
    }

    // Peony - many layered ruffled petals
    drawPeony(ctx) {
        const layers = 3;

        for (let layer = layers; layer > 0; layer--) {
            const layerSize = layer / layers;
            const petalCount = Math.floor(12 * layerSize);
            const baseRadius = 12 * this.size * layerSize;

            for (let i = 0; i < petalCount; i++) {
                const angle = (i / petalCount) * Math.PI * 2 + (layer * 0.3);
                const x = this.x + Math.cos(angle) * baseRadius;
                const y = this.y + Math.sin(angle) * baseRadius;

                ctx.save();
                ctx.translate(x, y);
                ctx.rotate(angle);

                ctx.fillStyle = this.petalColor;
                ctx.strokeStyle = '#333';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.ellipse(0, -5 * this.size * layerSize, 5 * this.size * layerSize, 10 * this.size * layerSize, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                ctx.restore();
            }
        }

        // Center
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(this.x, this.y, 4 * this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Draw all flowers
function drawFlowers() {
    flowers.forEach(flower => {
        flower.draw(ctx);
    });
}

// Animation loop
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawFlowers();
    requestAnimationFrame(animate);
}

animate();

// Touch events
canvas.addEventListener('touchstart', (e) => {
    touchStartTime = Date.now();
    const touch = e.touches[0];
    touchStartPos = {
        x: touch.clientX,
        y: touch.clientY
    };
});

canvas.addEventListener('touchend', (e) => {
    const touchDuration = Date.now() - touchStartTime;
    const touch = e.changedTouches[0];
    const touchEndPos = {
        x: touch.clientX,
        y: touch.clientY
    };

    // Check if it's a tap (minimal movement)
    const distance = Math.sqrt(
        Math.pow(touchEndPos.x - touchStartPos.x, 2) +
        Math.pow(touchEndPos.y - touchStartPos.y, 2)
    );

    if (distance < 10) {
        // Determine flower size based on press duration
        let flowerSize = 0.5; // small by default
        if (touchDuration > 1000) {
            flowerSize = 2.0; // large (long press > 1 second)
        } else if (touchDuration > 300) {
            flowerSize = 1.2; // medium (press > 300ms)
        }

        // Create flower at touch position
        const flower = new Flower(touchStartPos.x, touchStartPos.y, flowerSize);
        flowers.push(flower);

        // Visual feedback
        canvas.classList.add('flower-canvas');
        setTimeout(() => canvas.classList.remove('flower-canvas'), 100);
    }
});

// Mouse events (for desktop testing)
canvas.addEventListener('mousedown', (e) => {
    touchStartTime = Date.now();
    const rect = canvas.getBoundingClientRect();
    touchStartPos = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
});

canvas.addEventListener('mouseup', (e) => {
    const touchDuration = Date.now() - touchStartTime;
    const rect = canvas.getBoundingClientRect();
    const touchEndPos = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };

    // Check if it's a click (minimal movement)
    const distance = Math.sqrt(
        Math.pow(touchEndPos.x - touchStartPos.x, 2) +
        Math.pow(touchEndPos.y - touchStartPos.y, 2)
    );

    if (distance < 10) {
        // Determine flower size based on press duration
        let flowerSize = 0.5; // small by default
        if (touchDuration > 1000) {
            flowerSize = 2.0; // large (long press > 1 second)
        } else if (touchDuration > 300) {
            flowerSize = 1.2; // medium (press > 300ms)
        }

        // Create flower at click position
        const flower = new Flower(touchStartPos.x, touchStartPos.y, flowerSize);
        flowers.push(flower);

        // Visual feedback
        canvas.classList.add('flower-canvas');
        setTimeout(() => canvas.classList.remove('flower-canvas'), 100);
    }
});

// Clear canvas button
clearBtn.addEventListener('click', () => {
    flowers.length = 0;
});

// Prevent default touch behaviors
canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
});
