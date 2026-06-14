"use client";
import { Tabs } from "flowbite-react";
import { Overview, WhyAttendTab, PerformanceTab, ExhibitOverview, ExhibitExpoBoastTab, PartnersTab, FloorPlan, B2bMeeting, ExhibitorLIst, Top9Innovation, Seminar } from "./TabLists/TabLists";


export const VisitorsTab = () => {
    const visitSectionTabList = [
        { id: 1, title: "Overview", tab: <Overview /> },
        { id: 2, title: "Why Attend?", tab: <WhyAttendTab /> },
        { id: 3, title: "2023 Performance", tab: <PerformanceTab /> },
        { id: 4, title: "Exhibitors List", tab: <ExhibitorLIst /> },
        { id: 5, title: "Seminars", tab: <Seminar /> },
        // { id: 6, title: "B2B Meetings", tab: <B2bMeeting /> },
        { id: 7, title: "Top 9 Innovations", tab: <Top9Innovation /> },
    ];
    return <PageTabs tabList={visitSectionTabList} />

}
export const ExhibitsTab = () => {
    const exhibitSectionTabList = [
        { id: 1, title: "Overview", tab: <ExhibitOverview /> },
        { id: 2, title: "Strategic Partners", tab: <PartnersTab /> },
        { id: 3, title: "Exhibitor List", tab: <ExhibitorLIst /> },
        { id: 4, title: "2023 Performance", tab: <PerformanceTab /> },
        { id: 5, title: "2025 Event Floor Plan", tab: <FloorPlan /> },
        { id: 6, title: "Much Much more than an expo", tab: <ExhibitExpoBoastTab /> },
    ];
    return <PageTabs tabList={exhibitSectionTabList} />

}

const PageTabs = ({ tabList }) => {
    const customTabTheme = {
        base: "lg:grid grid-cols-[200px,_auto] xl:grid-cols-[280px,_auto]",
        tablist: {
            base: "flex lg:flex-col flex-wrap gap-2.5 md:pt-7 mb-1.5",
            tabitem: {
                base: "text-sm md:text-base px-[22px] py-2.5 xl:px-8 font-bold text-start whitespace-nowrap md:whitespace-normal",
                styles: {
                    default: {
                        base: "border-0 lg:hover:bg-jade-50 lg:hover:text-white duration-200 ease-in",
                        active: {
                            on: "text-primary-orange md:mr-0 bg-white",
                            off: "text-jade-50 bg-black-06 md:mr-4",
                        },
                    },
                },
            },
        },
        tabpanel: "",
    };

    return (
        <Tabs.Group
            aria-label="Default tabs"
            style="default"
            theme={customTabTheme}
            className="flex-nowrap border-0 overflow-x-auto scrollbar"
        >
            {tabList.map((tabItem, index) => (
                <Tabs.Item
                    key={tabItem.id}
                    title={tabItem.title}
                    active={index === 0}
                >
                    {tabItem.tab}
                </Tabs.Item>
            ))}
        </Tabs.Group>
    )
}