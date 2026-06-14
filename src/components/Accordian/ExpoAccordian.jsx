"use client";

import { Accordion } from "flowbite-react";

export default function ExpoAccordian() {
    const accordianInfo = [
        { id: 1, title: 'Location and Hours', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam error possimus quasi necessitatibus saepe aspernatur. Voluptas sed molestias sint neque!' },
        { id: 2, title: 'Entrance Fee', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam error possimus quasi necessitatibus saepe aspernatur. Voluptas sed molestias sint neque!' },
        { id: 3, title: 'Prohibited Items and activities', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam error possimus quasi necessitatibus saepe aspernatur. Voluptas sed molestias sint neque!' },
        { id: 4, title: 'Activities', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam error possimus quasi necessitatibus saepe aspernatur. Voluptas sed molestias sint neque!' }
    ]
    const AccordionCustomTheme = {
        base: 'rounded-none border-none',
        flush: {
            off: 'rounded-lg border',
            on: 'border-b',
        },
    };
    return (
        <Accordion
            theme={AccordionCustomTheme}
            collapseAll
        >
            {accordianInfo.map((items, index) => (
                <Accordion.Panel key={items.id} className="rounded-none">
                    <Accordion.Title className={`bg-black-03 focus:ring-0 first:rounded-t-none font-extrabold text-black py-7 px-10 accordian-modifier ${index != 0 ? 'mt-3.5' : ''}`}>{items.title}</Accordion.Title>
                    <Accordion.Content className={`bg-black-03 pt-0 pb-7 px-10 text-sm md:text-base`}>
                        <div>{items.desc}</div>
                    </Accordion.Content>
                </Accordion.Panel>
            ))}
        </Accordion>
    );
}
