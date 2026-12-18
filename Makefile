.PHONY: build test demo grafico serve assets check clean
build:
	@true
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1685 demo
grafico:
	./bin/ara1685 grafico assets/grafico.svg
serve:
	./bin/ara1685 serve
assets:
	python3 tools/make_assets.py
check: test
	cp assets/grafico.svg .grafico.before
	./bin/ara1685 grafico assets/grafico.svg
	diff .grafico.before assets/grafico.svg
	rm -f .grafico.before
	./bin/ara1685 demo > /dev/null
	./bin/ara1685 calc exemplo/entrada.json > /dev/null
clean:
	@true
