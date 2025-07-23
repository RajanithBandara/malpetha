function Footer() {
    return (
        <>
            <footer className="bg-gradient-to-r from-green-700 to-emerald-600 text-white py-6 font-poppins">
                <div className="container mx-auto text-center px-4">
                    <p className="text-lg font-medium mb-2">Ma Nodath Mal Petha {new Date().getFullYear()}</p>
                    <p className="text-sm mb-4">Organized by the Faculty of Computer Science</p>
                    <div className="flex justify-center space-x-4 mb-3">
                        <a href="#" className="text-green-300 hover:text-white transition-colors">
                            Contact
                        </a>
                        <a href="#" className="text-green-300 hover:text-white transition-colors">
                            Rules
                        </a>
                        <a href="#" className="text-green-300 hover:text-white transition-colors">
                            FAQ
                        </a>
                    </div>
                    <div className="text-xs text-gray-300">
                        &copy; {new Date().getFullYear()} All rights reserved
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer;