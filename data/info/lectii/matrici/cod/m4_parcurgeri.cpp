#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("mat.in");
int n, m, a[21][21];

int main()
{
    fin >> n >> m;
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            fin >> a[i][j];

    cout << "diagonale secundare:\n";    // elementele cu i + j = s (constant), s = 2 .. n+m
    for (int s = 2; s <= n + m; s++)
    {
        int i1 = s - m > 1 ? s - m : 1;                 // max(1, s-m)
        int i2 = s - 1 < n ? s - 1 : n;                 // min(n, s-1)
        for (int i = i1; i <= i2; i++) cout << a[i][s - i] << " ";
        cout << "\n";
    }

    cout << "paralele cu principala:\n"; // elementele cu j - i = d (constant), d = -(n-1) .. m-1
    for (int d = -(n - 1); d <= m - 1; d++)
    {
        for (int i = 1; i <= n; i++)
        {
            int j = i + d;
            if (j >= 1 && j <= m) cout << a[i][j] << " ";
        }
        cout << "\n";
    }

    cout << "spirala:";                 // de la (1,1), in sensul acelor de ceasornic
    int li = 1, ls = n, ci = 1, cs = m;     // marginile zonei ramase
    while (li <= ls && ci <= cs)
    {
        for (int j = ci; j <= cs; j++) cout << " " << a[li][j];         // dreapta
        for (int i = li + 1; i <= ls; i++) cout << " " << a[i][cs];     // jos
        if (li < ls)
            for (int j = cs - 1; j >= ci; j--) cout << " " << a[ls][j]; // stanga
        if (ci < cs)
            for (int i = ls - 1; i > li; i--) cout << " " << a[i][ci];  // sus
        li++; ls--; ci++; cs--;
    }
    cout << "\n";
    return 0;
}
