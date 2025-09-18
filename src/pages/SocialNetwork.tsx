import chibi from '../assets/images/duongdominic.jpg'

const SocialNetwork = () => {
    return (<>
        <div className="w-full flex justify-center gap-x-8">
            <div className="w-1/5 bg-blue-500 p-4">
                <div className="w-[100%] bg-(--purely-white) flex flex-col items-center py-5">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300">
                        <img src={chibi} alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                    <div className='w-[100%] flex justify-center my-5 gap-x-8'>
                        <div className='flex flex-col items-center'>
                            <h1 className='font-semibold'>99</h1>
                            <h1>Followers</h1>
                        </div>
                        <div className='flex flex-col items-center'>
                            <h1 className='font-semibold'>99</h1>
                            <h1>Friends</h1>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-2/5 h-64 bg-red-500"></div>
            <div className="w-1/5 h-64 bg-yellow-500"></div>
        </div>
    </>)
}

export default SocialNetwork;