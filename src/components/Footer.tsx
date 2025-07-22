function Footer() {
    return (
        <>
            <footer className="bg-gradient-to-r from-blue-800 to-purple-900 text-white py-6">
                <div className="container mx-auto text-center px-4">
                    <p className="text-lg font-medium mb-2">Coding Competition {new Date().getFullYear()}</p>
                    <p className="text-sm mb-4">Organized by the Department of Computer Science</p>
                    <div className="flex justify-center space-x-4 mb-3">
                        <a href="#" className="text-blue-300 hover:text-white transition-colors">
                            Contact
                        </a>
                        <a href="#" className="text-blue-300 hover:text-white transition-colors">
                            Rules
                        </a>
                        <a href="#" className="text-blue-300 hover:text-white transition-colors">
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