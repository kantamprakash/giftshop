# VS Code in the browser, with the tools giftshop needs: Java 21, Node 24, git, GitHub CLI.
FROM codercom/code-server:4.146.0

USER root
RUN apt-get update \
 && apt-get install -y --no-install-recommends gh git curl ca-certificates unzip less procps \
 && rm -rf /var/lib/apt/lists/*

COPY --from=eclipse-temurin:21-jdk /opt/java/openjdk /opt/java/openjdk
COPY --from=node:24-trixie-slim /usr/local/bin/node /usr/local/bin/node
COPY --from=node:24-trixie-slim /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s ../lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
 && ln -s ../lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx
ENV JAVA_HOME=/opt/java/openjdk PATH=/opt/java/openjdk/bin:$PATH

# The page shows "The editor failed to load" if the 22 MB workbench hasn't started within
# 10s. That's too short for a phone on mobile data (first load), so allow 60s.
RUN sed -i 's/vscode-startup-fallback-reveal 0s linear 10s forwards/vscode-startup-fallback-reveal 0s linear 60s forwards/' \
      /usr/lib/code-server/lib/vscode/out/vs/code/browser/workbench/workbench.html \
 && grep -q "linear 60s forwards" /usr/lib/code-server/lib/vscode/out/vs/code/browser/workbench/workbench.html

USER coder
