void f(int x)
{ if (x>0)
    { f(x-1);
      cout << x+1 << " ";
    }
  cout << x << " ";
}
