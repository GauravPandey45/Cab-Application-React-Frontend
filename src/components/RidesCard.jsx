
function RidesCard({Type,Duration,Fare,AcType}) {

  return (
    <div className="w-80 h-24 text-center bg-white border-2 border-black rounded-xl flex flex-row gap-8">
        <div className="w-2/6 h-2/3 mt-4">
            <img className="w-full h-full object-contain" src="Taxi.jpg" />
        </div>
        <div className="flex flex-row justify-center items-center gap-12">
            <div className="flex flex-col gap-2 ">
            <p className="font-bold text-base">{Type}</p>
            <p className="text-xs font-semibold">{AcType}</p>
            <p className="text-xs font-semibold">{Duration}min</p>
        </div>
        <div>
            <p className="font-bold text-lg mr-3">₹{Fare}</p>
        </div>
        </div>
    </div>
  )
}

export default RidesCard