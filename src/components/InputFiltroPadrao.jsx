"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState, useEffect } from "react";
import { fetchApi } from "@/utils/fetchApi";
import { getCookie } from "@/actions/handleCookie"; // Importe a função getCookie

export function ComboboxDemo({ onSelect, valueSelect }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [data, setData] = useState([]); // Estado para armazenar os dados da API
  const [loading, setLoading] = useState(true); // Estado para controlar o carregamento

  // Função para buscar os dados da API
  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log(valueSelect);
        const tokenAcess = await getCookie("access_token"); // Obtenha o token de acesso dos cookies
        const response = await fetchApi(
          process.env.NEXT_PUBLIC_API_URL + "turma",
          "GET",
          {},
          tokenAcess // Passando o token de autenticação
        );

        if (!response.isError && response.data) {
          // Adiciona as opções "Projetos" e "Todos" aos dados da API
          const turmas = response.data;
          const opcoesExtras = [
            { id: "todos", nome: "Todos" },
            { id: "projetos", nome: "Projetos" },
          ];

          // Combina os dados da API com as opções extras
          const dadosCompletos = [...opcoesExtras, ...turmas];

          // Ordena os dados na ordem desejada
          const ordemDesejada = ["Todos", "1º Ano", "2º Ano", "3º Ano", "Graduação", "Projetos"];
          const dadosOrdenados = dadosCompletos.sort((a, b) => {
            return ordemDesejada.indexOf(a.nome) - ordemDesejada.indexOf(b.nome);
          });

          setData(dadosOrdenados);
        } else {
          console.error("Erro ao buscar dados:", response.error);
        }
      } catch (error) {
        console.error("Erro na requisição:", error);
      } finally {
        setLoading(false); // Finaliza o carregamento
      }
    };

    fetchData();
  }, []);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          data-test="filtrarAno"
          aria-expanded={open}
          className="w-[200px] justify-between h-10 border border-gray-300"
        >
          {valueSelect
            ? data.find((item) => item.id === valueSelect)?.nome // Exibe o nome do item selecionado
            : "Filtrar por ano"}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Buscar..." />
          <CommandList>
            {loading ? (
              <CommandEmpty>Carregando...</CommandEmpty>
            ) : data.length === 0 ? (
              <CommandEmpty>Nenhum dado encontrado.</CommandEmpty>
            ) : (
              <CommandGroup>
                {data.map((item) => (
                  <div key={item.id}>
                    <CommandItem
                      data-test={item.nome} // Usa o nome como valor para o teste
                      key={item.id}
                      value={item.nome} // Usa o nome como valor
                      onSelect={() => {
                        setOpen(false);
                        setValue(item.id); // Define o ID como valor selecionado

                        if (onSelect) {
                          onSelect(item.id); // Passa o ID selecionado
                        }
                      }}
                    >
                      {item.nome} {/* Exibe o nome */}
                      <Check
                        className={cn(
                          "ml-auto",
                          value === item.id ? "opacity-100" : "opacity-0" // Marca o item selecionado pelo ID
                        )}
                      />
                    </CommandItem>
                  </div>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}