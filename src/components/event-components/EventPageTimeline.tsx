'use client';

function EventPageTimeline(){
    return(
        <section className="py-16 px-6 md:px-16 bg-green-50 font-poppins">
            <h2 className="text-3xl font-semibold text-center mb-10">Event Timeline</h2>
            <div className="max-w-4xl mx-auto space-y-6">
                {[
                    { time: "10:00 AM", title: "Opening Ceremony" },
                    { time: "10:30 AM", title: "Cultural Performances Begin" },
                    { time: "12:00 PM", title: "Exhibition & Gallery Walk" },
                    { time: "02:00 PM", title: "Student Folk Competition" },
                    { time: "04:00 PM", title: "Closing with Multicultural Parade" },
                ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                        <div className="text-green-600 font-bold">{item.time}</div>
                        <div className="text-gray-800">{item.title}</div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default EventPageTimeline;