function Footer() {
    return (
        <>
            <footer className="bg-black text-white py-6 font-poppins">
                <div className="container mx-auto text-center px-4">
                    <p className="text-lg font-medium mb-2">Ma Nodath Mal Petha {new Date().getFullYear()}</p>
                    <p className="text-sm mb-4">Organized by the Faculty of Computing</p>
                    <div className="text-xs text-gray-400">
                        &copy; {new Date().getFullYear()} All rights reserved
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer;