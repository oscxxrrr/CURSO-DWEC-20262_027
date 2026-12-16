import type { Movie } from "../types/movie";

type SearchFormProps = {
  movies: Movie[];
  selectId: (id: number) => void;
  onDelete: (id: number) => void;
  query: string;
  onSearch: (query: string) => void;
};

function SearchForm({ query, onSearch }: SearchFormProps) {
  function handleSearch(formData: FormData) {
    onSearch(String(formData.get("q")).trim());
  }

  return (
    <section>
      <search>
        <form action={handleSearch}>
          <div>
            <label htmlFor="q">Buscar por el titulo</label>
            <input id="q" name="q" type="search" defaultValue={query} />
          </div>

          <button type="submit">Buscar</button>
        </form>
      </search>
    </section>
  );
}

export default SearchForm;
