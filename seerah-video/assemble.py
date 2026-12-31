"""usage: python3 assemble.py epNN  ->  epNN.html = kit_head + epNN/scenes.js + kit_tail"""
import sys;ep=sys.argv[1]
open(f'{ep}.html','w').write(open('kit_head.html').read()+open(f'{ep}/scenes.js').read()+open('kit_tail.html').read())
