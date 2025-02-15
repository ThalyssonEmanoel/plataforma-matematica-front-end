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
import { fetchApi } from "@/utils/fetchApi"; // Importe a função fetchApi

export function ComboboxDemo({ onSelect, valueSelect }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [data, setData] = useState([]); // Estado para armazenar os dados da API
  const [loading, setLoading] = useState(true); // Estado para controlar o carregamento

  // Função para buscar os dados da API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetchApi(
          process.env.NEXT_PUBLIC_API_URL + "turma",
          "GET",
          {},
          process.env.NEXT_PUBLIC_PROFESSOR_TOKEN // Passando o token de autenticação
        );

        if (!response.isError && response.data) {
          setData(response.data); // Atualiza o estado com os dados da API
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
            ? data.find((item) => item.nome === valueSelect)?.nome // Exibe o nome selecionado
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
                      onSelect={(currentValue) => {
                        const selectedValue = currentValue === value ? "" : currentValue;
                        setOpen(false);
                        setValue(selectedValue);

                        const selectedItem = data.find(
                          (item) => item.nome === selectedValue // Encontra o item selecionado pelo nome
                        );

                        if (onSelect && selectedItem) {
                          onSelect(selectedItem.nome); // Passa o nome selecionado
                        }
                      }}
                    >
                      {item.nome} {/* Exibe o nome */}
                      <Check
                        className={cn(
                          "ml-auto",
                          value === item.nome ? "opacity-100" : "opacity-0" // Marca o item selecionado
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