"use client"




interface AlertProps {
    type: string,
    message: string

}
export default function Alert({
    type,
    message
}: AlertProps
) {
    if (type == "ERROR") {
        return (
            <div className=' w-full flex flex-row justify-center items-center h-auto z-1000     mx-auto fixed top-12.5   '>
                <div className='transition text-red-500 bg-red-100   ring-1 ring-red-700/30 px-3 py-2 rounded-md'>

                    {message}
                </div>
            </div>
        )
    } else if (type=="SUCCESS") {
        return (
            <div className=' w-full flex flex-row justify-center items-center h-auto z-1000      mx-auto fixed top-12.5   '>
                <div className='transition text-emerald-500 bg-emerald-200 ring-1 ring-emerald-700/30 px-3 py-2 rounded-md'>

                    {message}
                </div>
            </div>
        )
    }

    else {
        return (
            <div className=' w-full flex flex-row justify-center items-center h-auto z-1000      mx-auto fixed top-12.5   '>
                <div className='transition text-yellow-500 bg-yellow-200  ring-1 ring-yellow-700/30 px-3 py-2 rounded-md'>

                    {message}
                </div>
            </div>
        )
    }

}
