[
  {
    "name": "Lionel Messi",
    "nationality": "Argentina",
    "club": "Inter Miami",
    "position": "Forward",
    "age": 37,
    "goals": 819,
    "assists": 362,
    "appearances": 1080,
    "awards": [
      "7x Ballon d'Or",
      "4x Champions League Winner",
      "2022 World Cup Winner"
    ]
  },
  {
    "name": "Cristiano Ronaldo",
    "nationality": "Portugal",
    "club": "Al Nassr",
    "position": "Forward",
    "age": 39,
    "goals": 890,
    "assists": 250,
    "appearances": 1200,
    "awards": [
      "5x Ballon d'Or",
      "5x Champions League Winner",
      "Euro 2016 Winner"
    ]
  },
  {
    "name": "Kylian Mbappé",
    "nationality": "France",
    "club": "Paris Saint-Germain",
    "position": "Forward",
    "age": 26,
    "goals": 300,
    "assists": 150,
    "appearances": 400,
    "awards": [
      "2018 World Cup Winner",
      "5x Ligue 1 Winner"
    ]
  },
  {
    "name": "Erling Haaland",
    "nationality": "Norway",
    "club": "Manchester City",
    "position": "Forward",
    "age": 24,
    "goals": 220,
    "assists": 60,
    "appearances": 270,
    "awards": [
      "2023 Champions League Winner",
      "Premier League Golden Boot"
    ]
  },
  {
    "name": "Kevin De Bruyne",
    "nationality": "Belgium",
    "club": "Manchester City",
    "position": "Midfielder",
    "age": 33,
    "goals": 100,
    "assists": 250,
    "appearances": 600,
    "awards": [
      "2023 Champions League Winner",
      "4x Premier League Winner"
    ]
  }
]



// queries


// 1. Players with more than 500 goals
{ "goals": { "$gt": 500 } }

// 2. Midfielders
{ "position": "Midfielder" }

// 3. Players who have “World Cup Winner” in awards
{ "awards": { "$regex": "World Cup Winner" } }

// 4. Players younger than 30 with more than 200 goals
{ "age": { "$lt": 30 }, "goals": { "$gt": 200 } }

// 5. Players with more than 1000 appearances
{ "appearances": { "$gt": 1000 } }