import { FolderSearch, RotateCcw } from "lucide-react";
import DiplomaButton from "./diploma-button";
import { Flat } from '@alptugidin/react-circular-progress-bar';

export default function Result(){
    return(
        <>
            <h2 className="text-blue-600 text-2xl font-semibold bg-amber-600 pt-6 mb-4">Results:</h2>
            <div className="flex gap-4 h-128.5">
                <div className="max-w-65 bg-blue-50 border border-blue-200 p-9 flex items-center justify-center">
                    <div className=" flex flex-col gap-6 items-center">
                        <div className=" -scale-x-100 w-51 h-51">
                            <Flat
                                // progress={percentage}
                                showMiniCircle={false}
                                showValue={false}
                                sx={{
                                    strokeColor: "#00BC7D",    
                                    bgStrokeColor: "#EF4444",    
                                    barWidth: 10,
                                    shape: "full",
                                    boxShadow: "none",
                                    strokeLinecap: 'cut',
    
                                }}
                            />
                        </div>
                        <div className="flex flex-col gap-2.5 h-16.5 p-2.5">
                            <p className="text-black text-sm font-medium flex gap-2.5 items-center"><span className="h-4 w-4 bg-emerald-500 block"></span>Correct: 20</p>
                            <p className="text-black text-sm font-medium flex gap-2.5 items-center"><span className="h-4 w-4 bg-red-500 block"></span>Incorrect: 25</p>
                        </div>
                    </div>
                </div>
                <div className="grow">

                </div>
            </div>
            <div className="text-sm font-medium flex justify-center  gap-4 pt-6">
                <DiplomaButton  className="bg-blue-600 text-white" title="Restart" icon={<RotateCcw size={18} />}/>
                <DiplomaButton className="bg-blue-600 text-white" title="Explore" icon={<FolderSearch size={18} />}/>
            </div>

        </>
    )
}