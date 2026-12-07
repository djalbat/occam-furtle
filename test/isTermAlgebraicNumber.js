"use strict";

const { levels } =require("necessary"),
      { queryUtilities } = require("occam-query");

const { createSuite } = require("./helpers/test"),
      { nominalValuesFromContent } = require("./helpers/nominal");

const { ERROR_LEVEL } = levels,
      { nodeQuery } = queryUtilities;

const logLevel = ERROR_LEVEL,
      filePath = "algebraic-numbers/Functions/Algebraic numbers.ftl",
      projectName = "algebraic-numbers",
      procedureName = "isTermAlgebraicNumber",
      projectsDirectoryPath = "../../Mathematics";

const termNodeQuery = nodeQuery("/step/statement/equality!/term[0]"),
      indeterminateTermNodeQuery = nodeQuery("/term/argument[1]/term/argument[1]/term"),
      content = ` 1𝘴𝘵 𝘳𝘰𝘰𝘵 𝘰𝘧 2x = x
`;

describe(projectName, () => {
  createSuite(logLevel, filePath, projectName, procedureName, projectsDirectoryPath, (context) => {
    const nominalValues = nominalValuesFromContent(content, (node) => {
      const statementNode = node, ///
            termNode = termNodeQuery(statementNode),
            indeterminateTermNode = indeterminateTermNodeQuery(termNode),
            nodes = [
              termNode,
              indeterminateTermNode
            ];

      return nodes;
    }, context);

    return nominalValues;
  });
});
