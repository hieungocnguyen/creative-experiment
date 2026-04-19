import Image from "next/image";
import Menu from "@/component/Menu";

const HeroSection = () => {
    return (
        <section className="min-h-[80svh] h-svh w-full">
            <header className="px-6 py-4 flex items-center justify-between">
                <Image src="assets/logo.svg" alt="Logo" width={56} height={56} />
                <Menu />
                <div className="">
                    <button className="bg-black text-white px-4 py-2 rounded-full">
                        Get started
                    </button>
                </div>
            </header>
        </section>
    )
}

export default HeroSection