const processData = [
    {
        id: "01",
        title: "Discovery",
        desc: "We begin by thoroughly understanding your business goals, target audience, and project requirements. We conduct in-depth research to gather insights and define project objectives, allowing us to develop a tailored strategy."
    },
    {
        id: "02",
        title: "Planning and Strategy",
        desc: "Based on the gathered information, we create a comprehensive project plan and strategy. This includes defining project milestones, timelines, deliverables, and resource allocation. We collaborate closely with you to align our strategy with your vision."
    },
    {
        id: "03",
        title: "Design",
        desc: "Our expert designers translate the project requirements into captivating visual designs. We create wireframes, mockups, and interactive prototypes to showcase the user interface, user experience, and overall design aesthetics. We iterate on the designs based on your feedback until we achieve the perfect look and feel."
    },
    {
        id: "04",
        title: "Development",
        desc: "Once the designs are approved, our skilled development team brings them to life. We use cutting-edge technologies and coding best practices to build robust and scalable digital products. Throughout the development phase, we maintain open lines of communication to keep you updated on progress and address any questions or concerns."
    },
    {
        id: "05",
        title: "Testing and Quality Assurance",
        desc: "We conduct rigorous testing to ensure that your digital product functions flawlessly across different devices, browsers, and operating systems. Our quality assurance team meticulously checks for bugs, usability issues, and performance bottlenecks. We strive for a seamless user experience and a high level of reliability."
    },
    {
        id: "06",
        title: "Deployment and Launch",
        desc: "When your digital product is thoroughly tested and meets your satisfaction, we prepare for deployment. We handle all the technical aspects of launching your product, ensuring a smooth transition from development to the live environment. We assist with setting up hosting, configuring servers, and managing any required integrations."
    },
    {
        id: "07",
        title: "Post-Launch Support",
        desc: "Our commitment to your success doesn't end with the launch. We provide ongoing support and maintenance services to ensure your digital product continues to perform optimally. We offer different support packages based on your needs, including bug fixes, feature enhancements, security updates, and technical support."
    },
    {
        id: "08",
        title: "Continuous Improvement",
        desc: "We believe in continuous improvement and strive to optimize your digital product even after launch. We monitor user feedback, analytics, and market trends to identify opportunities for enhancement and growth. We proactively suggest improvements and updates to keep your digital product ahead of the curve."
    }
];

const processContainer = document.getElementById('steps_flow_grid');

processContainer.innerHTML = processData.map(item => `
    <div class="steps-flow-item">
        <div class="flow-card-inner">
            <div class="flow-card-top">
                <span class="flow-step-num">${item.id}</span>
                <div class="flow-h-spacer"></div>
                <h3 class="flow-step-label">${item.title}</h3>
            </div>
            <div class="flow-card-divider"></div>
            <div class="flow-card-bottom">
                <p class="flow-step-desc">${item.desc}</p>
            </div>
        </div>
    </div>
`).join('');

// --- ЛОГИКА ПОЛЗУНКА (Range Slider) ---
const track = document.getElementById('range_track');
const fill = document.getElementById('range_fill');
const thumb1 = document.getElementById('handle_one');
const thumb2 = document.getElementById('handle_two');
const val1 = document.getElementById('price_min');
const val2 = document.getElementById('price_max');

let minVal = 10;
let maxVal = 50;

function updateSlider() {
    if (minVal > maxVal - 5) minVal = maxVal - 5;
    if (maxVal < minVal + 5) maxVal = minVal + 5;

    thumb1.style.left = `${minVal}%`;
    thumb2.style.left = `${maxVal}%`;

    fill.style.left = `${minVal}%`;
    fill.style.width = `${maxVal - minVal}%`;

    val1.innerText = `$${Math.round(minVal * 100)}`;
    val2.innerText = `$${Math.round(maxVal * 100)}`;

    val1.style.left = `${minVal}%`;
    val2.style.left = `${maxVal}%`;
}

function makeDraggable(thumb, isMin) {
    let isDragging = false;
    thumb.addEventListener('mousedown', () => isDragging = true);
    window.addEventListener('mouseup', () => isDragging = false);
    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        let rect = track.getBoundingClientRect();
        let percent = ((e.clientX - rect.left) / rect.width) * 100;
        if (percent < 0) percent = 0;
        if (percent > 100) percent = 100;

        if (isMin) minVal = percent;
        else maxVal = percent;
        updateSlider();
    });
}

makeDraggable(thumb1, true);
makeDraggable(thumb2, false);
updateSlider();

// --- ЛОГИКА КНОПКИ SUBMIT ---
const submitButton = document.getElementById('form_submit_btn');
submitButton.addEventListener('click', () => {
    alert("Данные успешно отправлены!");
});
