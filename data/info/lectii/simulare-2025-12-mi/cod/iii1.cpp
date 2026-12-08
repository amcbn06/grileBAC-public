#include <iostream>
using namespace std;

bool prim(int n)
{
    if (n < 2) return false;
    for (int d = 2; (long long)d * d <= n; d++)
    {
        if (n % d == 0) return false;
    }
    return true;
}

// n = p * q, cu p, q prime distincte ?
bool aproapePrim(int n)
{
    for (int p = 2; (long long)p * p <= n; p++)
    {
        if (n % p == 0)              // p = cel mai mic divizor (prim)
        {
            int q = n / p;
            return q != p && prim(q);
        }
    }
    return false;                    // n prim sau n = 1
}

void AproapePrime(int a, int b, int &c, int &d)
{
    int i = a;
    while (i <= b && !aproapePrim(i)) i++;
    if (i > b) { c = d = 0; return; }   // nu exista niciunul
    c = i;
    i = b;
    while (!aproapePrim(i)) i--;        // se opreste cel tarziu in c
    d = i;
    if (c == d) c = d = 0;              // exista doar unul
}
