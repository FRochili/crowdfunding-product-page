import ProgressBar from "./progressBar"

export default function Container2() {
    const stats = {
        totalRaised: 89914,
        goal: 100000,
        totalBackers: 5007,
        daysLeft: 56
    }

    return (
        <div className="bg-white relative w-4/5 max-w-xl mx-auto mb-8 px-8 py-12 rounded-md z-10 shadow-md">
            <ul className="list-none text-gray-500 flex flex-col justify-center items-center gap-8 divide-y divide-gray-200 text-center">
                <li className="pb-8">
                    <span className="text-gray-950 font-bold text-3xl">$89,914</span>
                    <p className="mt-4">of $100,000 backed</p>
                </li>
                <li className="pb-8">
                    <span className="text-gray-950 font-bold text-3xl">5,007</span>
                    <p className="mt-4">total backers</p>
                </li>
                <li className="pb-8">
                    <span className="text-gray-950 font-bold text-3xl">56</span>
                    <p className="mt-4">days left</p>
                </li>
            </ul>
            <ProgressBar totalRaised={stats.totalRaised} goal={stats.goal} />
        </div>
    )
}