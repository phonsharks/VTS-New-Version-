// app/page.js
//import { UserDTO } from "../app/assets/dtos/userDto";
//import { testData } from "../app/assets/dtos/test.json";

export default async function Home() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
    method: "GET",
  });
  const users  = await response.json();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl mb-8 text-center">
        Oyuncu Bilgileri
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((player:any) => (
          <div key={player.id} className="valorant-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">{player.name}</h2>
              
            </div>
            <div className="space-y-2">
              <p className="flex items-center">
                <span className="text-[--valorant-red] mr-2">K/D:</span>
                {/* alınacak olan API içerisinden çekilecek */}
                {(Math.random() * 2 + 1).toFixed(2)}
              </p>
              <p className="flex items-center">
                <span className="text-[--valorant-red] mr-2">Win Rate:</span>
                {/* alınacak olan API içerisinden çekilecek */}
                {Math.floor(Math.random() * 30 + 40)}%
              </p>
              <p className="flex items-center">
                <span className="text-[--valorant-red] mr-2">Favori Ajan:</span>
                {/* alınacak olan API içerisinden çekilecek */}
                {
                  ["Jett", "Raze", "Phoenix", "Sage", "Omen"][
                    Math.floor(Math.random() * 5)
                  ]
                }
              </p>
              <p className="flex items-center">
                <span className="text-[--valorant-red] mr-2">İletişim:</span>
                {player.email}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
