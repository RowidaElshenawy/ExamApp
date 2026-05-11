
interface IHeadingProps{
    title:string;
    icon:React.ReactNode;
}
const Heading = ({title,icon}:IHeadingProps) => {
  return <div className="flex items-center bg-blue-600 text-white mb-6">
  <span>{icon}</span>
  <h1 className=' p-4 font-semibold text-3xl font-inter'>{title}</h1>
  </div>
}

export default Heading


