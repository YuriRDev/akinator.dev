"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import axios from "axios";

interface BayesData {
  yes: number;
  no: number;
  unknown: number;
}

interface ChartData {
  entries: {
    id: string;
    name: string;
    QuestionsEntries: {
      id: number;
      yes: number;
      no: number;
      unknown: number;
      questionsId: number;
    }[];
  }[];
  questions: {
    id: number;
    question: string;
  }[];
}

export default function Chart({ entries, questions }: ChartData) {
  const [searchTerm, setSearchTerm] = useState("");
  const [clicked, setClicked] = useState<string>("");

  const questionSorted = questions.sort((a, b) => a.id - b.id);

  const filteredCharacters = useMemo(() => {
    return entries.filter(({ name }) =>
      name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const getCellColor = (data: BayesData) => {
    const total = data.yes + data.no + data.unknown;
    if (total === 0) return "bg-gray-100 dark:bg-gray-900/30";

    const yesRatio = data.yes / total;
    if (yesRatio >= 0.7) return "bg-green-100 dark:bg-green-900/30";
    if (yesRatio >= 0.5) return "bg-yellow-100 dark:bg-yellow-900/30";
    if (yesRatio >= 0.3) return "bg-orange-100 dark:bg-orange-900/30";
    return "bg-red-100 dark:bg-red-900/30";
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-full mx-auto space-y-6">
        <Card className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search characters or questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="overflow-auto max-h-[80vh]">
            <table className="w-full border-collapse">
              <thead className="sticky top-0 bg-muted/50 backdrop-blur-sm">
                <tr>
                  <th className="sticky left-0 bg-muted/50 backdrop-blur-sm border-r border-border p-3 text-left min-w-[200px]">
                    <p className="flex items-center gap-2 font-semibold">
                      Entries{" "}
                      <span className="text-xs">({entries.length})</span>
                    </p>
                  </th>
                  {questionSorted.map(({ id, question }) => (
                    <th
                      key={id}
                      className="border-r border-border p-3 text-center min-w-[120px]"
                    >
                      <p className="flex items-center gap-2 font-semibold text-[10px]">
                        {question}
                      </p>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredCharacters.map(
                  ({ id: cid, name, QuestionsEntries }, i) => (
                    <tr
                      key={cid}
                      className={cn(
                        "hover:bg-muted/30 transition-colors",
                        i % 2 === 0 && "bg-muted/10"
                      )}
                    >
                      <td className="sticky left-0 bg-background border-r border-border p-3 font-medium">
                        {name}
                      </td>
                      {questionSorted.map(({ id }) => {
                        const {
                          no,
                          unknown,
                          yes,
                          id: questionEntryId,
                        } = QuestionsEntries.find(
                          ({ questionsId }) => questionsId === id
                        ) || { no: 0, unknown: 0, yes: 0 };

                        const total = yes + no;
                        const yesRatio = yes / total;

                        return (
                          <td
                            onClick={async () => {
                              await axios
                                .post(`/api/questionentry`, {
                                  id: questionEntryId,
                                })
                                .then(() => {
                                  console.log("deleted lol");
                                })
                                .catch((err) => {
                                  alert(err.response.data.error);
                                });
                            }}
                            key={id}
                            className={cn(
                              "border-r border-border p-2 text-center cursor-pointer transition-colors",
                              cn(getCellColor({ no, unknown, yes })),
                              "hover:ring-2 hover:ring-ring/20"
                            )}
                          >
                            <div className="space-y-1">
                              <div className="text-xs font-medium">
                                {yesRatio.toFixed(2)}%
                              </div>
                              <div className="text-xs text-muted-foreground">
                                <span className="text-green-600">{yes}</span> /
                                <span className="text-red-600">{no}</span>
                              </div>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
