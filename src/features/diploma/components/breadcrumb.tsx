'use client'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/shared/components/ui/breadcrumb";
import { usePathname } from "next/navigation";

export default  function  BreadCrumb(){
  const path =usePathname();
  const arrPath=path.split("/").filter(Boolean)
  const lastLength=arrPath.length-1
  return <>
    <Breadcrumb className="p-4 bg-white">
        <BreadcrumbList className="font-normal text-sm text-gray-400">
          <BreadcrumbItem>
              <BreadcrumbLink href="/" >Diplomas</BreadcrumbLink>
          </BreadcrumbItem>
          {arrPath.map((item,index) =>{
            const href="/" + arrPath.slice(0,index+1).join("/")
            // console.log(href)
            return<div className="flex items-center " key={index}>
            <BreadcrumbSeparator />
            <BreadcrumbItem >
              <BreadcrumbLink className={`${index===lastLength ? "text-blue-300": ""}`} href={href}>{item.charAt(0).toUpperCase() + item.slice(1)}</BreadcrumbLink>
            </BreadcrumbItem>
          </div>})}
        </BreadcrumbList>
    </Breadcrumb>
    </>
};

