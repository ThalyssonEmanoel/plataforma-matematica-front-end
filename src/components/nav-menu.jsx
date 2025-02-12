'use client'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from 'next/image';
import '../global.css';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ChevronDown } from 'lucide-react';
import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/utils/fetchApi";
import env from "dotenv"
import VerificarPermissao from "./VerificarPermissao";

env.config();

export const useUserData = () => {
  return useQuery({
    queryKey: ['navData'],
    queryFn: async () => {
      const response = await fetchApi('http://localhost:3051/usuario/1');
      if (response.isError) {
        console.log(response);
        
        throw response.error;
      }
      return response;
    },
  });
};

const getInitials = (nome) => {
  if (!nome) return ""; 
  const palavras = nome.trim().split(" ");
  const primeiraLetra = palavras[0]?.[0]?.toUpperCase() || "";
  const segundaLetra = palavras[1]?.[0]?.toUpperCase() || "";
  return `${primeiraLetra}${segundaLetra}`;
};

const Header = ({ texto, link, mainPage}) => {
  const { data } = useUserData();
  const nome = data?.data?.nome;
  const matricula = data?.data?.matricula;
  const iniciais = getInitials(nome);

  return (
    <main className='bg-neutral-800 p-5 flex flex-row justify-between items-center'>
      <div className="text-white no-underline mr-16 ml-32 font-varela text-xl">
        <ul className="flex items-center" data-test="nav-menu">
          <li className="mr-16">
            <a href="/modulos">
              <Image src="/icon-4m.png" alt="icon for 4m" width={75} height={75} />
            </a>
          </li>
          <li className="mr-5">
            <a href="/modulos" className={`${mainPage === 'modulos' ? 'border-b-4 border-verde pb-6' : 'text-white no-underline hover:border-b-4 border-gray-400 pb-6'}`}>
              Módulos
            </a>
          </li>
          <VerificarPermissao rota="usuario" verbo="post">
            <li className="mr-5">
              <a href={"/usuarios"} className={`${mainPage === 'usuarios' ? 'border-b-4 border-verde pb-6' : 'text-white no-underline hover:border-b-4 border-gray-400 pb-6'}`}>
                Usuários
              </a>
            </li>
          </VerificarPermissao>
          <li className="mr-5">
            <a href={link.n1} className={`${mainPage === 'nome1' ? 'border-b-4 border-verde pb-6' : 'text-white no-underline hover:border-b-4 border-gray-400 pb-6'}`}>
              {texto.nome1}
            </a>
          </li>
          <li className="mr-5">
            <a href={link.n2} className={`${mainPage === 'nome2' ? 'border-b-4 border-verde pb-6' : 'text-white no-underline hover:border-b-4 border-gray-400 pb-6'}`}>
              {texto.nome2}
            </a>
          </li>
        </ul>
      </div>
      <div className="mr-36 hover:bg-zinc-600 hover:rounded-full active:bg-verde_escuro rounded-full ">
        <DropdownMenu>
          <DropdownMenuTrigger className='flex items-center'>
            <Avatar>
              <AvatarImage src='/default-avatar.jpg' />{/* Atualizar futuramente para pegar o avatar do usuário */}
              <AvatarFallback className="text-white bg-verde text-xl">{iniciais}</AvatarFallback>
            </Avatar>
            <ChevronDown className="ml-1 text-white" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52 bg-zinc-700 text-white rounded-lg border-zinc-600 mt-5">  
            <DropdownMenuItem>
              <DropdownMenuLabel className="text-xl">Nome: <span className="font-normal ">{nome}</span></DropdownMenuLabel>
            </DropdownMenuItem>
            <DropdownMenuItem >
              <DropdownMenuLabel className="text-xl">Matrícula: <span className="font-normal">{matricula}</span></DropdownMenuLabel>
            </DropdownMenuItem>
            <a href="/login">
              <DropdownMenuItem className="text-red-600 text-lg pl-5 hover:cursor-pointer">Alterar senha</DropdownMenuItem>
            </a>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </main>
  );
};

export default Header;