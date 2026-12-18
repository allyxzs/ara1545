.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1545 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1545 demo
grafico:
	./bin/ara1545 grafico > assets/grafico.svg
serve:
	./bin/ara1545 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1545 grafico > /tmp/ara1545-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1545-grafico-check.svg
	./bin/ara1545 demo > /dev/null
	./bin/ara1545 report exemplo/notebook.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
