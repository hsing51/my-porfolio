import Photo from "@/components/Photo";
import Social from "@/components/Social";
import Stats from "@/components/Stats";
import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";

export default function Home() {
  return (
    <section className="h-full">
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          <div className="text-center xl:text-left order-2 xl:order-none">
            <span>Software Developer</span>
            <h1 className="h1">
              Hello I'm <br /> <span>H Sing</span>
            </h1>
            <p className="max-w-[500px] mb-9 text-white/80">I excel at crafting elegant digital experiences and I am proficient in various programing languages and technologies</p>
            <div className="flex flex-col xl:flex-row items-center gap-8">
              <Button
                size='lg'
                variant='outline'
                className="uppercase flex items-center gap-2 "
              >
                <span>Download CV</span>
                <FiDownload className="text-xl" />
              </Button>

              <div className="mb-8 xl:mb-0">
                <Social
                  containerStyles='flex gap-6'
                  iconStyles='flex w-9 h-9 border border-green-400 rounded-full items-center justify-center
                              test-base text-green-400 hover:bg-green-400 hover:text-black hover:transition-all duration-500' />
              </div>
            </div>
          </div>
          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <Photo />
          </div>
        </div>
      </div>
      <Stats />
    </section>
  );
}
