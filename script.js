function calculateWater() {
    const input = document.getElementById("input").value;
    const heights = input.split(",").map(Number);

    const n = heights.length;
    const leftMax = new Array(n).fill(0);
    const rightMax = new Array(n).fill(0);

    // left max
    leftMax[0] = heights[0];
    for (let i = 1; i < n; i++) {
        leftMax[i] = Math.max(leftMax[i - 1], heights[i]);
    }

    // right max
    rightMax[n - 1] = heights[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        rightMax[i] = Math.max(rightMax[i + 1], heights[i]);
    }

    let totalWater = 0;
    const water = new Array(n).fill(0);

    for (let i = 0; i < n; i++) {
        water[i] = Math.min(leftMax[i], rightMax[i]) - heights[i];
        if (water[i] > 0) totalWater += water[i];
        else water[i] = 0;
    }

    document.getElementById("result").innerText =
        `Total Water Stored: ${totalWater} units`;

    drawGrid(heights, water);
}

function drawGrid(heights, water) {
    const grid = document.getElementById("grid");
    grid.innerHTML = "";

    const maxHeight = Math.max(...heights.map((h, i) => h + water[i]));

    for (let i = 0; i < heights.length; i++) {
        const col = document.createElement("div");
        col.className = "column";

        for (let h = maxHeight; h > 0; h--) {
            const cell = document.createElement("div");
            cell.className = "block";

            if (h <= heights[i]) {
                cell.classList.add("wall");
            } else if (h <= heights[i] + water[i]) {
                cell.classList.add("water");
            }

            col.appendChild(cell);
        }

        grid.appendChild(col);
    }
}
