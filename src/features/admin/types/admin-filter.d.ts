export type TSortBy="title" | "createdAt"
export type TSortOrder="asc" | "desc"
export type TImmutable="true" | "false" | "null"
export type FilterValues = {
  search: string;
  immutable: TImmutable;
};
export type AdminFilterProps={
   onApply: (filters: FilterValues) => void;
}
export type AdminSelectProps={
    list:{label:string; value:TImmutable}[];
    value: TImmutable;
    onChange: (value: TImmutable) => void;
}
