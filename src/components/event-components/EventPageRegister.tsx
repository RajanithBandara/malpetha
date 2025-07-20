'use client';

function EventPageRegister(){
    return(
        <section className="py-16 px-6 md:px-16 bg-white text-center font-poppins">
            <h2 className="text-3xl font-bold mb-4">Join the Journey</h2>
            <p className="text-gray-600 max-w-xl mx-auto mb-6">
                Register now to be part of this unforgettable cultural voyage. Step into the tales you&apos;ve never heard.
            </p>
            <a
                href="/register"
                className="inline-block px-8 py-3 bg-green-600 text-white rounded-full text-lg font-medium hover:bg-green-700 transition"
            >
                Register Now
            </a>
        </section>
    )
}

export default EventPageRegister;