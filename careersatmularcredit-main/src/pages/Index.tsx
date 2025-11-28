import { useState } from "react";
import { CareersHero } from "@/components/careers/CareersHero";
import { JobCard } from "@/components/careers/JobCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { jobs } from "@/data/jobs";
import { jobCategories } from "@/types/job";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState(jobCategories[0]);

  const filteredJobs = jobs.filter((job) => job.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <CareersHero />
      
      <main className="container mx-auto max-w-6xl px-4 py-12">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-foreground">Open Positions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our current job openings and find the perfect role that matches your skills and career goals.
            </p>
          </div>

          <Tabs 
            value={selectedCategory} 
            onValueChange={(value) => setSelectedCategory(value as typeof selectedCategory)}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2 h-auto p-2 bg-muted/50">
              {jobCategories.map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground whitespace-normal h-auto py-3 px-4 text-sm"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            {jobCategories.map((category) => (
              <TabsContent
                key={category}
                value={category}
                className="mt-8 space-y-6"
              >
                {filteredJobs.length > 0 ? (
                  <div className="grid gap-6">
                    {filteredJobs.map((job) => (
                      <JobCard key={job.id} job={job} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">
                      No positions available in this category at the moment.
                    </p>
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Index;
