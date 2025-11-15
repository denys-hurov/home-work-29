class Slider {
    constructor(containerSelector, config = {}) {
        this.container = document.querySelector(containerSelector);

        this.config = Object.assign({
            slides: [],
            autoPlay: true,
            autoPlayInterval: 3000,
            showIndicators: true
        }, config);

        this.currentIndex = 0;
        this.intervalId = null;

        this.init();
    }

    init() {
        this.createSlides();
        this.createControls();
        if (this.config.showIndicators) this.createIndicators();
        this.update();
        this.addMouseScroll();
        if (this.config.autoPlay) this.startAutoPlay();
    }

    createSlides() {
        this.container.innerHTML = '';

        this.config.slides.forEach(text => {
            const slide = document.createElement('div');
            slide.className = 'slide';
            slide.textContent = text;
            this.container.appendChild(slide);
        });

        this.slides = this.container.querySelectorAll('.slide');
    }

    createControls() {
        const controls = document.createElement('div');
        controls.className = 'slider-controls';

        this.previousButton = this.createButton('Previous', () => this.prev());
        this.nextButton = this.createButton('Next', () => this.next());
        this.pauseButton = this.createButton('Pause', () => this.toggleAutoplay());

        controls.appendChild(this.previousButton);
        controls.appendChild(this.pauseButton);
        controls.appendChild(this.nextButton);

        this.container.appendChild(controls);
    }

    createIndicators() {
        this.indicators = document.createElement('div');
        this.indicators.className = 'slider-indicators';

        this.dots = [];

        this.slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.className = 'indicator';
            dot.addEventListener('click', () => this.goTo(index));
            this.indicators.appendChild(dot);
            this.dots.push(dot);
        });

        this.container.appendChild(this.indicators);
    }

    createButton(text, action) {
        const btn = document.createElement('button');
        btn.textContent = text;
        btn.addEventListener('click', action);
        return btn;
    }

    update() {
        this.slides.forEach(slide => slide.style.display = 'none');
        this.slides[this.currentIndex].style.display = 'block';

        if (this.config.showIndicators) {
            this.dots.forEach(dot => dot.classList.remove('active'));
            this.dots[this.currentIndex].classList.add('active');
        }
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.update();
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.update();
    }

    goTo(index) {
        this.currentIndex = index;
        this.update();
    }

    startAutoPlay() {
        this.intervalId = setInterval(() => this.next(), this.config.autoPlayInterval);
    }

    stopAutoPlay() {
        clearInterval(this.intervalId);
        this.intervalId = null;
    }

    toggleAutoplay() {
        if (this.intervalId) {
            this.stopAutoPlay();
            this.pauseButton.textContent = 'Start';
        } else {
            this.startAutoPlay();
            this.pauseButton.textContent = 'Pause';
        }
    }

    addMouseScroll() {
        this.container.addEventListener('wheel', (e) => {
            e.deltaY > 0 ? this.next() : this.prev();
        });
    }
}

// Run slider
new Slider('#slider', {
    slides: ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4', 'Slide 5'],
    autoPlay: true,
    autoPlayInterval: 4000,
    showIndicators: true
});
