
import React from "react";


const Portfolio1 = () => {
  return (

<div class="bg-white dark:bg-white py-6 sm:py-8 lg:py-12">
    <div class="mx-auto max-w-screen-2xl px-4 md:px-8">
        <div class="mb-4 flex items-center justify-between gap-8 sm:mb-8 md:mb-12">
            <div class="flex items-center gap-12">
                <h2 class="text-2xl font-bold text-gray-800 lg:text-3xl dark:text-black">Showcasing Excellence</h2>

                <p class="hidden max-w-screen-sm text-lg text-gray-500 dark:text-gray-900 md:block">
                Explore a diverse portfolio of projects that highlight our commitment to innovation, quality, and delivering exceptional results for our clients.
                </p>
            </div>

            <a href="/it portfolio"
                class="inline-block rounded-lg border bg-white dark:bg-blue-600 dark:border-none px-4 py-2 text-center text-sm font-semibold text-gray-500 dark:text-gray-200 outline-none ring-indigo-300 transition duration-100 hover:bg-blue-300 focus-visible:ring active:bg-gray-200 md:px-8 md:py-3 md:text-base">
                More
            </a>
        </div>

        <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 xl:gap-3">
            {/* <!-- image - start --> */}
            <a href="https://www.ariqt.com/"
                class="group relative flex h-48 items-end overflow-hidden rounded-lg bg-gray-100 shadow-lg md:h-80">
                <div className="project1 absolute inset-0 h-full w-full object-cover object-center transition duration-200 group-hover:scale-110" />

                <div
                    class="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-800 via-transparent to-transparent opacity-50">
                </div>

                <span class="relative ml-4 mb-3 inline-block text-sm text-white md:ml-5 md:text-lg">Project 1</span>
            </a>
            {/* <!-- image - end --> */}

            {/* <!-- image - start --> */}
            <a href="https://interviewaudit.com/"
                class="group relative flex h-48 items-end overflow-hidden rounded-lg bg-gray-100 shadow-lg md:col-span-2 md:h-80">
                <div className="project2 absolute inset-0 h-full w-full object-cover object-center transition duration-200 group-hover:scale-110" />

                <div
                    class="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-800 via-transparent to-transparent opacity-50">
                </div>

                <span class="relative ml-4 mb-3 inline-block text-sm text-white md:ml-5 md:text-lg">Project 2</span>
            </a>
            {/* <!-- image - end --> */}

            {/* <!-- image - start --> */}
            <a href="https://bryscaves.com/"
                class="group relative flex h-48 items-end overflow-hidden rounded-lg bg-gray-100 shadow-lg md:col-span-2 md:h-80">
                <div className="project3 absolute inset-0 h-full w-full object-cover object-center transition duration-200 group-hover:scale-110" />

                <div
                    class="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-800 via-transparent to-transparent opacity-50">
                </div>

                <span class="relative ml-4 mb-3 inline-block text-sm text-white md:ml-5 md:text-lg">Project 3</span>
            </a>
            {/* <!-- image - end --> */}

            {/* <!-- image - start --> */}
            <a href="https://www.sifsindia.com/"
                class="group relative flex h-48 items-end overflow-hidden rounded-lg bg-gray-100 shadow-lg md:h-80">
                <div className="project4 absolute inset-0 h-full w-full object-cover object-center transition duration-200 group-hover:scale-110" />

                <div
                    class="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-800 via-transparent to-transparent opacity-50">
                </div>

                <span class="relative ml-4 mb-3 inline-block text-sm text-white md:ml-5 md:text-lg">Project 4</span>
            </a>
            {/* <!-- image - end --> */}
        </div>
    </div>
</div>
  );
};

export default Portfolio1;
