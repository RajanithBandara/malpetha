'use client';

function EventPageHero() {
    return (
        <div className="p-14">
            <section
                className="relative w-full max-w-[2000px] aspect-[16/9] bg-cover bg-center flex items-center justify-center text-center rounded-3xl overflow-hidden shadow-2xl mx-auto"
                style={{backgroundImage: `url('/event-content/event-hero.jpg')`}}>
            </section>
        </div>
    );
}

export default EventPageHero;