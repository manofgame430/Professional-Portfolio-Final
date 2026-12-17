
import * as THREE from "three";
import { CSS2DObject } from "three/addons/renderers/CSS2DRenderer.js";

let skills = [
    ["React", "React.ico"],
    ["HTML", "HTML.webp"],
    ["CSS", "CSS.png"],
    ["JavaScript", "JavaScript.png"],
    ["Python", "Python.png"],
    ["Java", "Java.png"],
    ["Three.js", "Three.js.png"],
    ["SQL", "SQL.png"],
    ["Git", "Git.webp"],
    ["Godot", "Godot.png"],
    ["Django", "DJango.webp"],
    ["Spring", "Spring.png"],
    ["PostgreSQL", "PostgreSQL.png"],
    ["ChatGPT", "ChatGPT-Logo.png"],
    ["Github Copilot", "Copilot.webp"],
    ["Blender", "Blender.webp"]
];

export function createPortfolioIcosahedron({
    scale = 1,
    iconPath = "Images/Icons/",
    labelClass = "skill-icon",
    iconScale = 2,
    onSkillClick = null
} = {}) {

    // Create the main object group
    const group = new THREE.Group();

    // Create the geometry
    const geometry = new THREE.IcosahedronGeometry(15, 2);

    // Create the three original materials
    const solidMaterial = new THREE.MeshBasicMaterial({
        color: 0x101010
    });

    const wireMaterial = new THREE.MeshBasicMaterial({
        color: 0xff6e00,
        wireframe: true,
        transparent: true,
        opacity: 0.9
    });

    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0xff6e00,
        wireframe: true,
        transparent: true,
        opacity: 0.12,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    // Build the object
    const objectModel = new THREE.Group();

    const solid = new THREE.Mesh(geometry, solidMaterial);
    const wires = new THREE.Mesh(geometry, wireMaterial);
    const glow = new THREE.Mesh(geometry, glowMaterial);

    glow.scale.setScalar(1.025);

    objectModel.add(solid, wires, glow);
    group.add(objectModel);

    // Create and store the skill labels so they can be rebuilt responsively.
    const labels = [];

    // Six skills always fit in one horizontal row.
    const skillsPerRow = 6;

    // These values are changed by setLayout() for responsive screens.
    let rowSpacing = 8;
    let labelRadius = 16;
    let skillIconSize = 32 * iconScale;

    // IMPORTANT: `labelSurfaceOffset` moves every skill outside the geometry.
    // Positive values move labels outward; negative values move them toward the center.
    let labelSurfaceOffset = 1.5;

    function rebuildLabels() {

        labels.forEach((label) => group.remove(label));
        labels.length = 0;

        const rowCount = Math.ceil(skills.length / skillsPerRow);
        const iconSize = typeof skillIconSize === "number"
            ? `${skillIconSize}px`
            : skillIconSize;

        skills.forEach(([name, file], index) => {

            const row = Math.floor(index / skillsPerRow);
            const column = index % skillsPerRow;
            const angle = column * Math.PI * 2 / skillsPerRow;

            const element = document.createElement("div");
            element.className = labelClass;
            element.style.touchAction = "manipulation";

            element.innerHTML =
                `<img src="${iconPath}${file}" alt=""><span>${name}</span>`;

            // Change `skillIconSize` (set by setLayout.iconSize) to resize every skill icon.
            const icon = element.querySelector("img");
            if (icon) {
                icon.style.width = iconSize;
                icon.style.height = iconSize;
                icon.style.maxWidth = "none";
                icon.style.maxHeight = "none";
                icon.style.objectFit = "contain";
            }

            const label = new CSS2DObject(element);
            const y = (row - (rowCount - 1) / 2) * rowSpacing;

            // Keep row labels on the actual icosahedron radius (15), while using
            // labelRadius only to control responsive horizontal spread.
            const horizontalRadius = Math.min(labelRadius, 16);
            const ringRadius = Math.sqrt(
                Math.max(0, horizontalRadius * horizontalRadius - y * y)
            );

            // Normalize X/Y/Z together, then place the label on the real geometry surface.
            // labelSurfaceOffset moves every skill uniformly outward or inward.
            const surfacePosition = new THREE.Vector3(
                Math.sin(angle) * ringRadius,
                y,
                Math.cos(angle) * ringRadius
            );

            if (surfacePosition.lengthSq() === 0) {
                surfacePosition.z = 15;
            }

            surfacePosition.normalize()
                .multiplyScalar(15 + labelSurfaceOffset);

            label.userData.basePosition = surfacePosition.clone();

            label.userData.element = element;
            label.userData.skillName = name;

            // A skill label can open a separate 3D or UI view when clicked.
            // Use pointerup so CSS2D labels also work through monitor drag controls.
            element.addEventListener("pointerup", (event) => {
                event.preventDefault();
                event.stopPropagation();
                if (typeof onSkillClick === "function") {
                    onSkillClick(name, element);
                }
            });

            group.add(label);
            labels.push(label);
        });

        setScale(scale);
    }

    rebuildLabels();

    // Resize the object and its labels together
    function setScale(value) {

        objectModel.scale.setScalar(value);

        labels.forEach((label) => {
            label.position
                .copy(label.userData.basePosition)
                .multiplyScalar(value);
        });
    }

    // Hide labels facing away from the camera
    function updateLabels(camera) {

        group.updateMatrixWorld(true);

        const center = new THREE.Vector3();
        const cameraPosition = new THREE.Vector3();

        group.getWorldPosition(center);
        camera.getWorldPosition(cameraPosition);

        labels.forEach((label) => {

            const worldPosition = new THREE.Vector3();
            label.getWorldPosition(worldPosition);

            const normal = worldPosition
                .clone()
                .sub(center)
                .normalize();

            const direction = cameraPosition
                .clone()
                .sub(worldPosition)
                .normalize();

            const facing = normal.dot(direction);
            const element = label.userData.element;

            element.style.opacity =
                Math.max(0, Math.min(1, facing * 2.5));

            element.classList.toggle(
                "skill-icon-visible",
                facing > 0.1
            );
        });
    }

    setScale(scale);

    // Set responsive layout values and rebuild labels while keeping the same model.
    function setLayout({
        iconSize = 32 * iconScale,
        spacing = 8,
        radius = 16,
        zOffset = labelSurfaceOffset
    } = {}) {

        skillIconSize = iconSize;
        rowSpacing = spacing;
        labelRadius = radius;
        labelSurfaceOffset = zOffset;
        rebuildLabels();
    }

    // Replace the complete skill list and recalculate all rows automatically.
    function setSkills(newSkills) {
        skills = Array.isArray(newSkills)
            ? newSkills.map((skill) => [...skill])
            : [];
        rebuildLabels();
    }

    // Add one skill and recalculate rows immediately.
    function addSkill(name, file) {
        skills = [...skills, [name, file]];
        rebuildLabels();
    }

    return {
        group,
        setScale,
        setLayout,
        setSkills,
        addSkill,
        updateLabels
    };
}
