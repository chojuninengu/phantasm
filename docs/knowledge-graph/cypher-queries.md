# PHANTASM Cypher Queries: Forensic Architecture Analysis

## 1. Detect Zombie Modules (Dead Code with No Incoming References)
Finds code symbols that have no inbound calls from active entry points and have not been modified for over 180 days:

```cypher
MATCH (m:Module)
WHERE NOT ()-[:CALLS]->(m) 
  AND NOT ()-[:IMPORTS]->(m)
  AND m.daysSinceLastCommit > 180
RETURN m.id AS zombieModule, m.path, m.linesOfCode
ORDER BY m.linesOfCode DESC;
```

## 2. Identify Ghost Authors (Departed Contributors Holding Nexus Modules)
Identifies critical system modules whose primary author has left or has zero commits in the past 12 months:

```cypher
MATCH (m:Module)-[:AUTHORED_BY]->(a:Author)
WHERE a.isActive = false
MATCH (other:Module)-[:CALLS]->(m)
WITH m, a, count(other) AS dependentCount
WHERE dependentCount > 5
RETURN m.id AS highRiskModule, a.name AS ghostAuthor, dependentCount
ORDER BY dependentCount DESC;
```

## 3. Compute Blast Radius for a Refactoring Operation
Traverses downstream dependencies up to 3 hops away to evaluate potential impact before modifying a module:

```cypher
MATCH path = (target:Module {id: $targetId})<-[:CALLS*1..3]-(dependent:Module)
RETURN dependent.id, length(path) AS distance, dependent.testCoverage
ORDER BY distance ASC;
```
