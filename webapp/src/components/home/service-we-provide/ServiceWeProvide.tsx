import React from 'react';
import Service from "@/components/home/service-we-provide/Service";

const img = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiB4PSIwIiB5PSIwIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgNTEyIDUxMiIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgY2xhc3M9IiI+PGc+PHBhdGggZD0iTTE5Ni4wNjkgMjYzLjk1M2E3LjQ5OCA3LjQ5OCAwIDAgMCA2LjQyNS0zLjYzMmwxMy41MzEtMjIuNDc1IDE3LjkzIDI4LjQ5MmE3LjQ5OCA3LjQ5OCAwIDAgMCAxMi44NTctLjI2OWwyOC44NjUtNTAuNDM2IDM4Ljc2OCA3MC42NWE3LjUwMSA3LjUwMSAwIDAgMCA2LjQ0MiAzLjg5MWwuMTMzLjAwMWE3LjUwMSA3LjUwMSAwIDAgMCA2LjQ0My0zLjY2MmwyNC4xNTMtNDAuNTQ2aDU4LjI0MmE3LjUgNy41IDAgMCAwIDAtMTVoLTYyLjUwNGE3LjQ5OCA3LjQ5OCAwIDAgMC02LjQ0MyAzLjY2MmwtMTkuNjI0IDMyLjk0Mi0zOC44OTctNzAuODg2YTcuNTAyIDcuNTAyIDAgMCAwLTYuNTA4LTMuODkyaC0uMDY4YTcuNSA3LjUgMCAwIDAtNi41MDkgMy43NzRsLTI5LjMwOCA1MS4yMS0xNy43NjYtMjguMjMxYTcuNSA3LjUgMCAwIDAtNi4zNDgtMy41MDVoLS4wNzRhNy40OTcgNy40OTcgMCAwIDAtNi4zNTEgMy42MzFsLTE3LjYyOCAyOS4yODFoLTQyLjYyNWE3LjUgNy41IDAgMCAwIDAgMTV6TTQyMy4wOTYgNTUuNzk1YTcuNSA3LjUgMCAwIDAtNy41IDcuNXYyMi4xMjRoLTIyLjEyMmE3LjUgNy41IDAgMCAwIDAgMTVoMjIuMTIydjIyLjEyNWE3LjUgNy41IDAgMCAwIDE1IDB2LTIyLjEyNWgyMi4xMjJhNy41IDcuNSAwIDAgMCAwLTE1aC0yMi4xMjJWNjMuMjk1YTcuNSA3LjUgMCAwIDAtNy41LTcuNXoiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjEiIGRhdGEtb3JpZ2luYWw9IiMwMDAwMDAiIGNsYXNzPSIiPjwvcGF0aD48cGF0aCBkPSJNNDQ5LjU2IDMxMi43NmMzNi41MzktMzkuMDYzIDQ3LjAxMS05OC4xMzIgMjYuOTI2LTE0OC43NzJDNDk4LjAzOSAxNDcuNzQ0IDUxMiAxMjEuOTMzIDUxMiA5Mi45MTljMC00OS4wMjUtMzkuODgyLTg4LjkwOS04OC45MDQtODguOTA5LTIwLjEzNyAwLTM5Ljg1NiA2LjkxMS01NS41MjYgMTkuNDZhNy41IDcuNSAwIDAgMCA5LjM3NiAxMS43MDhDMzkwLjE1NCAyNC42IDQwNi4xMTIgMTkuMDEgNDIzLjA5NSAxOS4wMWM0MC43NSAwIDczLjkwNCAzMy4xNTYgNzMuOTA0IDczLjkwOSAwIDQwLjc3LTMzLjE1MyA3My45MzgtNzMuOTA0IDczLjkzOC0zNy45NDMgMC02OS4yODYtMjguNzM4LTczLjQ0OC02NS41ODktLjAwOC0uMDg1LS4wMjItLjE3MS0uMDMzLS4yNTdhNzQuMzI3IDc0LjMyNyAwIDAgMS0uNDUyLTguMDkyYzAtMTEuNTc2IDIuNjAxLTIyLjY0NiA3LjcyOS0zMi45MDRhNy41MDIgNy41MDIgMCAwIDAtMy4zNTQtMTAuMDYzIDcuNTAyIDcuNTAyIDAgMCAwLTEwLjA2MyAzLjM1NGMtNi4xNzkgMTIuMzU5LTkuMzEyIDI1LjY4Ny05LjMxMiAzOS42MTIgMCAxLjI2LjAzMyAyLjUxMi4wODUgMy43Ni0xOC45MzggNi43NjktMzYuNjE1IDE3LjkwMi01MS40MjkgMzIuNDcxbC04LjI5IDguMTUtLjExLS4xMS04LjE1LTguMDNjLTI2LjM3LTI2LTYwLjg5LTQwLjUzLTk0LjcyLTM5LjgzLTI4LjE1LjU4LTUzLjA2IDExLjYxLTcyLjAzIDMxLjg5YTcuNTA2IDcuNTA2IDAgMCAwIC4zNiAxMC42MWMzLjAzIDIuODIgNy43NyAyLjY3IDEwLjYtLjM2IDE2LjE0LTE3LjI2IDM3LjM2LTI2LjY1IDYxLjM4LTI3LjE0IDI5LjgtLjYxIDYwLjM3IDEyLjM0IDgzLjg4IDM1LjUxbDguMTYgOC4wNGMzLjk0IDMuODggNy4zIDUuODEgMTAuNjUgNS44MSAzLjMyIDAgNi42My0xLjkgMTAuNS01LjdsOC4yOS04LjE1YzEyLjQ1Ny0xMi4yNDQgMjcuMTUtMjEuNzc4IDQyLjg4LTI3Ljg5MyA4LjczNyAzOS45MjggNDQuMzY4IDY5LjkxIDg2Ljg3NiA2OS45MSAxNC41NTMgMCAyOC4zLTMuNTE2IDQwLjQzNy05Ljc0NCAxNi42MTkgNDQuNzAxIDcuMDc3IDk2LjEyNi0yNC44NzMgMTMwLjMzNkwzMzAuOTkgNDEyLjY2bC04LjkxIDEuNzRjLTIuMTYuNDItNC4wNy44LTUuODEgMS4xNS0xMS4zIDIuMjktMTQgMi44My0yNy4yMy43OWwtNjQuMTUtMTEuNzNjLTguNzQtMy4wMi03Ljg2LTkuOTgtNy4zNy0xMi4wNy43Ny0zLjI1IDMuNzktOC41IDEwLjI4LTcuNTJsLjE4LjAzYzIuODkuMzcgNS45OS43NyA5LjIzIDEuMTggMTIuMTUgMS41NyAyNS45MSAzLjM0IDM4LjEzIDQuNTkgMjUgMi41MyAzOS4xNC0xMC41OSA0Mi4wOC0yNC43MyAyLjk5LTE0LjQxLTUuMjItMzMuNTctMzAuMzItNDEuNTgtLjMtLjA5LS42MS0uMTctLjkzLS4yM2wtNDEuMzEtNy41OGMtMjIuNDItNC4xMS0zOS44Ni0uOTQtNjYuMjYgMy44Ni02Ljk4IDEuMjctMTQuOSAyLjctMjMuNzIgNC4xNWwtMTkuNTggMy4yMi02LjAzLTYuMTctMTguODUtMTkuM2MtMzUuMjMtMzcuNzctNDMuMDQtOTYuOTMtMTguOTYtMTQzLjkgMS44OS0zLjY4LjQzLTguMi0zLjI1LTEwLjA5LTMuNjktMS44OS04LjIxLS40NC0xMC4xIDMuMjUtMjYuOTIgNTIuNTItMTguMTIgMTE4Ljc0IDIxLjQxIDE2MS4wNC4wNC4wNC4wOC4wOC4xMS4xMmwxNy42IDE4LjAyLTMyLjc3OCA1LjM4OHYtLjg1NmMwLTUuNzkxLTUuMTA5LTEwLjUwMi0xMS4zODktMTAuNTAySDExLjM2QzUuMDk2IDMyNC45MyAwIDMyOS42NDEgMCAzMzUuNDMydjEzMS45NjVjMCA1Ljc5MSA1LjA5NiAxMC41MDIgMTEuMzYgMTAuNTAyaDYxLjcwNGM2LjI4IDAgMTEuMzg5LTQuNzExIDExLjM4OS0xMC41MDJ2LS45MDlMMTUxLjkgNDg0Ljg0bDYyLjI2IDE2LjkyYzE0LjIxIDQuNDEgMjUuNjYgNi4yMyAzNi4xMSA2LjIzIDE2LjU0IDAgMzAuNTktNC41NCA0OS4xNS0xMC41NCAxLjY1LS41MyAzLjM0LTEuMDggNS4wOC0xLjY0bDEyMi42OS0zOS4zNGMxNC4yMi00LjU2IDI0LjM0LTE0LjggMjcuMDYtMjcuMzkgMi4xMS05Ljc2LS44My0xOS40LTcuODctMjUuNzktNS43LTUuMTctMTkuMS0xMi41OS00NC45My00LjQybC00NC41NCA4LjcxIDkyLjU0LTk0LjdjLjA0LS4wNC4wNy0uMDguMTEtLjEyek0xNSA0NjIuODk5di0xMjIuOTdoNTQuNDUydjUuMTUzbC0uMDAyLjA0N3YxMTEuNTRsLjAwMi4wMjZ2Ni4yMDR6bTM5MC42LTQ5LjYwOWMxMy44NC00LjQ0IDI1LjAzLTQuMDQgMzAuNzEgMS4xMSAzLjA2IDIuNzggNC4yNiA2Ljk4IDMuMjggMTEuNS0xLjU4IDcuMjktNy45MyAxMy4zOC0xNi45OCAxNi4yOGwtMTIyLjcgMzkuMzVjLTEuNzUuNTYtMy40NSAxLjExLTUuMTEgMS42NS0yOS4zNSA5LjQ4LTQ0LjA4IDE0LjI1LTc2LjMyIDQuMjItLjA4LS4wMy0uMTctLjA1LS4yNi0uMDhMODQuNDUyIDQ1MC45NDFWMzUxLjQ5bDcyLjg1OC0xMS45N2M4Ljk0LTEuNDcgMTYuOTMtMi45MyAyMy45OC00LjIxIDI1LjY1LTQuNjYgNDEuMTQtNy40NyA2MC44Ni0zLjg1bDQwLjgzIDcuNDljMTUuOTIgNS4yMyAyMS40MSAxNi4xMiAxOS43NSAyNC4wOS0xLjkxIDkuMjEtMTIuMDcgMTQuMjYtMjUuODcgMTIuODYtMTIuMDItMS4yMy0yNS42OC0yLjk5LTM3LjczLTQuNTQtMy4yMi0uNDItNi4zMS0uODItOS4xOC0xLjE4LTE0LjM0LTIuMTItMjQuNDUgNy45MS0yNy4wMyAxOC45NC0uNTUgMi4zNS0uNzcgNC44NS0uNjEgNy4zNy41NSA5LjEyIDYgMTguNTggMTguNDQgMjIuNTUuMzEuMSA0LjQ1Ljg3IDQuNDUuODdsNjEuMjUgMTEuMi4yLjAzYzEyLjY0IDEuOTcgMTguMTEgMS44IDI1Ljg2LjQzIDIuMDMtLjM2IDEwLjMxLTIuMDQgMTIuNDQtMi40NWwxMy41LTIuNjRzNjYuODctMTMuMSA2Ny4xNS0xMy4xOXoiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjEiIGRhdGEtb3JpZ2luYWw9IiMwMDAwMDAiIGNsYXNzPSIiPjwvcGF0aD48L2c+PC9zdmc+"
const s = [
    {
        title: "لورم ایپسوم",
        img: img,
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
    },
    {
        title: "لورم ایپسوم",
        img: img,
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
    },
    {
        title: "لورم ایپسوم",
        img: img,
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
    },
    {
        title: "لورم ایپسوم",
        img: img,
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
    }, {
        title: "لورم ایپسوم",
        img: img,
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
    }, {
        title: "لورم ایپسوم",
        img: img,
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
    },


]
export default function ServiceWeProvide() {

    return (
       <div className={"w-full flex h-[700px] justify-center"}>
           <div className={"w-10/12"}>
               <div className={"flex my-10 flex-col items-start gap-5"}>
                   <strong className={"text-4xl"}>خدماتی که ما ارائه می دهیم :</strong>
                   <div className={"w-1/12 rounded h-1 bg-[#3DC7F5]"}></div>
                   <div className={"text-gray-500"}>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است</div>
               </div>
               <div className={"w-full grid grid-cols-3 gap-10"}>
                   {s.map((service,i) => {
                       return <Service key={i} img={service.img} description={service.description} title={service.title}/>
                   })}
               </div>
           </div>
       </div>
    );
}

