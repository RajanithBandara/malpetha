'use client';

function EventPageHero(){
    return(
        <section className="relative w-full h-[80vh] bg-cover bg-center flex items-center justify-center text-center"
                 style={{ backgroundImage: `url('/hero-folk.jpg')` }}>
            <div className="bg-black/50 w-full h-full absolute inset-0 z-0" />
            <div className="relative z-10 text-white px-4">
                <h1 className="text-4xl md:text-6xl font-bold">Flower Path I Never Know</h1>
                <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
                    Explore the untold tales, forgotten melodies, and vibrant colors of folklore from around the globe.
                </p>
            </div>
        </section>
    )
}

export default EventPageHero;