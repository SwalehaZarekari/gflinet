
/* its passes from maincontainer.jsx*/
const VideoTitle = ({title,overview}) => {
  return (
    <div className=" w-screen aspect-video pt-[15%] md:px-12 px-6 absolute text-white bg-gradient-to-r from-black">
        <h1 className=" text-lg md:text-5xl font-bold">{title}</h1>
        <p className=" hidden md:inline-block py:4 md:py-6 md:font-bold font-light md:text-medium text-xs w-3/4 md:w-2/4">{overview}</p>
        <div className="mt-3">
          <button className="bg-white text-black p-1 md:px-5 text-sm m-1 md:text-lg font-semibold rounded-lg md:m-2 hover:bg-opacity-80"> ▸Play</button>
          <button className="bg-gray-500 bg-opacity-50 p-1 md:px-5 text-sm m-1 md:text-lg font-semibold text-white rounded-lg hover:bg-opacity-25"> ⓘ More info</button>

        </div>
    </div>
  )
}

export default VideoTitle;